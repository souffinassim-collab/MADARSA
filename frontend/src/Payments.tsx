import { useEffect, useState } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel,
  IonInput, IonSelect, IonSelectOption, IonButton, IonModal, IonButtons, IonIcon,
  IonSearchbar, IonAlert, IonCard, IonCardHeader, IonCardTitle, IonCardContent
} from '@ionic/react';
import { pencil, trash, add, download } from 'ionicons/icons';
import { PaymentsAPI, StudentsAPI } from './services';
import { formatDZD } from './currency';
import { useTranslation } from 'react-i18next';
import { exportToExcel, exportToPDF } from './exportUtils';

type Payment = {
  id: number;
  studentId: number;
  amountDZD: number;
  month: number;
  year: number;
  method: 'CASH' | 'CARD' | 'TRANSFER';
  note?: string;
  paidAt?: string;
  student?: { firstName: string; lastName: string };
};

type Student = { id: number; firstName: string; lastName: string };

export default function Payments() {
  const { t } = useTranslation();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [filtered, setFiltered] = useState<Payment[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [form, setForm] = useState<Partial<Payment>>({
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    method: 'CASH'
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  async function load() {
    const [p, s] = await Promise.all([PaymentsAPI.list(), StudentsAPI.list()]);
    setPayments(p as Payment[]);
    setStudents(s as Student[]);
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    let result = [...payments];
    
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => {
        const studentName = p.student ? `${p.student.firstName} ${p.student.lastName}`.toLowerCase() : '';
        return studentName.includes(q) ||
          p.amountDZD.toString().includes(q) ||
          p.method.toLowerCase().includes(q) ||
          p.note?.toLowerCase().includes(q);
      });
    }
    
    result.sort((a, b) => {
      const aDate = a.paidAt ? new Date(a.paidAt).getTime() : 0;
      const bDate = b.paidAt ? new Date(b.paidAt).getTime() : 0;
      return bDate - aDate;
    });
    
    setFiltered(result);
    setCurrentPage(1);
  }, [payments, search]);

  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  async function submit() {
    if (!form.studentId || !form.amountDZD || !form.month || !form.year || !form.method) return;
    setLoading(true);
    try {
      if (editingId) {
        await PaymentsAPI.update(editingId, form);
      } else {
        await PaymentsAPI.create(form);
      }
      setForm({ year: new Date().getFullYear(), month: new Date().getMonth() + 1, method: 'CASH' });
      setEditingId(null);
      setShowModal(false);
      await load();
    } finally {
      setLoading(false);
    }
  }

  function startEdit(payment: Payment) {
    setForm({ ...payment });
    setEditingId(payment.id);
    setShowModal(true);
  }

  function startDelete(id: number) {
    setDeleteId(id);
    setShowDeleteAlert(true);
  }

  async function confirmDelete() {
    if (!deleteId) return;
    setLoading(true);
    try {
      await PaymentsAPI.delete(deleteId);
      await load();
    } finally {
      setLoading(false);
      setShowDeleteAlert(false);
      setDeleteId(null);
    }
  }

  function handleExportExcel() {
    exportToExcel(
      filtered.map(p => ({
        ...p,
        studentName: p.student ? `${p.student.firstName} ${p.student.lastName}` : '',
        methodLabel: p.method === 'CASH' ? t('cash') : p.method === 'CARD' ? t('card') : t('transfer')
      })),
      'paiements',
      [
        { key: 'studentName', label: t('students') },
        { key: 'amountDZD', label: t('amount') },
        { key: 'month', label: t('month') },
        { key: 'year', label: t('year') },
        { key: 'methodLabel', label: t('method') },
        { key: 'note', label: t('note') }
      ]
    );
  }

  function handleExportPDF() {
    exportToPDF(
      filtered.map(p => ({
        ...p,
        studentName: p.student ? `${p.student.firstName} ${p.student.lastName}` : '',
        methodLabel: p.method === 'CASH' ? t('cash') : p.method === 'CARD' ? t('card') : t('transfer')
      })),
      'paiements',
      [
        { key: 'studentName', label: t('students') },
        { key: 'amountDZD', label: t('amount') },
        { key: 'month', label: t('month') },
        { key: 'year', label: t('year') },
        { key: 'methodLabel', label: t('method') },
        { key: 'note', label: t('note') }
      ],
      t('payments')
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t('payments')}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={() => { setForm({ year: new Date().getFullYear(), month: new Date().getMonth() + 1, method: 'CASH' }); setEditingId(null); setShowModal(true); }}>
              <IonIcon icon={add} />
            </IonButton>
            <IonButton onClick={handleExportExcel}>
              <IonIcon icon={download} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>{t('search')}</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonSearchbar value={search} onIonInput={(e) => setSearch(e.detail.value || '')} placeholder={t('search')} />
          </IonCardContent>
        </IonCard>

        <IonList>
          {paginated.map((p) => (
            <IonItem key={p.id} lines="full">
              <IonLabel>
                <div><strong>{p.student ? `${p.student.firstName} ${p.student.lastName}` : `#${p.studentId}`}</strong></div>
                <div>{formatDZD(Number(p.amountDZD))} — {p.month}/{p.year} — {p.method === 'CASH' ? t('cash') : p.method === 'CARD' ? t('card') : t('transfer')}</div>
                {p.note && <div>{p.note}</div>}
              </IonLabel>
              <IonButtons slot="end">
                <IonButton 
                  fill="clear" 
                  color="primary"
                  onClick={() => startEdit(p)}
                  title={t('edit')}
                >
                  <IonIcon icon={pencil} slot="icon-only" />
                </IonButton>
                <IonButton 
                  fill="clear" 
                  color="danger" 
                  onClick={() => startDelete(p.id)}
                  title={t('delete')}
                >
                  <IonIcon icon={trash} slot="icon-only" />
                </IonButton>
              </IonButtons>
            </IonItem>
          ))}
        </IonList>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: 20 }}>{t('noData')}</div>
        )}

        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 16 }}>
            <IonButton disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>
              {'<'}
            </IonButton>
            <span style={{ alignSelf: 'center' }}>
              {t('page')} {currentPage} {t('of')} {totalPages}
            </span>
            <IonButton disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>
              {'>'}
            </IonButton>
          </div>
        )}

        <IonModal isOpen={showModal} onDidDismiss={() => setShowModal(false)}>
          <IonHeader>
            <IonToolbar>
              <IonTitle>{editingId ? t('editPayment') : t('addPayment')}</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setShowModal(false)}>{t('cancel')}</IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <div style={{ display: 'grid', gap: 16 }}>
              <IonSelect
                label={t('students')}
                value={form.studentId}
                onIonChange={(e) => setForm({ ...form, studentId: Number(e.detail.value) })}
              >
                {students.map(s => (
                  <IonSelectOption key={s.id} value={s.id}>{s.firstName} {s.lastName}</IonSelectOption>
                ))}
              </IonSelect>
              <IonInput
                type="number"
                label={t('amount')}
                value={form.amountDZD as any}
                onIonInput={(e) => setForm({ ...form, amountDZD: Number(e.detail.value) })}
              />
              <IonInput
                type="number"
                label={t('month')}
                value={form.month as any}
                onIonInput={(e) => setForm({ ...form, month: Number(e.detail.value) })}
              />
              <IonInput
                type="number"
                label={t('year')}
                value={form.year as any}
                onIonInput={(e) => setForm({ ...form, year: Number(e.detail.value) })}
              />
              <IonSelect
                label={t('method')}
                value={form.method}
                onIonChange={(e) => setForm({ ...form, method: e.detail.value })}
              >
                <IonSelectOption value="CASH">{t('cash')}</IonSelectOption>
                <IonSelectOption value="CARD">{t('card')}</IonSelectOption>
                <IonSelectOption value="TRANSFER">{t('transfer')}</IonSelectOption>
              </IonSelect>
              <IonInput
                label={t('note')}
                value={form.note}
                onIonInput={(e) => setForm({ ...form, note: e.detail.value || '' })}
              />
              <IonButton onClick={submit} disabled={loading || !form.studentId || !form.amountDZD || !form.month || !form.year || !form.method}>
                {t('save')}
              </IonButton>
            </div>
          </IonContent>
        </IonModal>

        <IonAlert
          isOpen={showDeleteAlert}
          onDidDismiss={() => setShowDeleteAlert(false)}
          header={t('delete')}
          message={t('confirmDelete')}
          buttons={[
            { text: t('cancel'), role: 'cancel' },
            { text: t('delete'), role: 'destructive', handler: confirmDelete }
          ]}
        />
      </IonContent>
    </IonPage>
  );
}
