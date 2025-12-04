import { useEffect, useState } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel,
  IonInput, IonButton, IonSelect, IonSelectOption, IonModal, IonButtons, IonIcon,
  IonSearchbar, IonAlert, IonCard, IonCardHeader, IonCardTitle, IonCardContent
} from '@ionic/react';
import { pencil, trash, add } from 'ionicons/icons';
import { QuranAPI, StudentsAPI } from './services';
import { useTranslation } from 'react-i18next';

type Row = {
  id: number;
  studentId: number;
  surah: string;
  fromAyah: number;
  toAyah: number;
  notes?: string;
  recordedAt?: string;
  student?: any;
};

type Student = { id: number; firstName: string; lastName: string };

export default function Quran() {
  const { t } = useTranslation();
  const [rows, setRows] = useState<Row[]>([]);
  const [filtered, setFiltered] = useState<Row[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [form, setForm] = useState<Partial<Row>>({});
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  async function load() {
    const [q, s] = await Promise.all([QuranAPI.list(), StudentsAPI.list()]);
    setRows(q as any);
    setStudents(s as any);
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    let result = [...rows];
    
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(r => {
        const studentName = r.student ? `${r.student.firstName} ${r.student.lastName}`.toLowerCase() : '';
        return studentName.includes(q) ||
          r.surah.toLowerCase().includes(q) ||
          r.notes?.toLowerCase().includes(q);
      });
    }
    
    result.sort((a, b) => {
      const aDate = a.recordedAt ? new Date(a.recordedAt).getTime() : 0;
      const bDate = b.recordedAt ? new Date(b.recordedAt).getTime() : 0;
      return bDate - aDate;
    });
    
    setFiltered(result);
    setCurrentPage(1);
  }, [rows, search]);

  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  async function submit() {
    if (!form.studentId || !form.surah || !form.fromAyah || !form.toAyah) return;
    setLoading(true);
    try {
      if (editingId) {
        await QuranAPI.update(editingId, form);
      } else {
        await QuranAPI.create(form);
      }
      setForm({});
      setEditingId(null);
      setShowModal(false);
      await load();
    } finally {
      setLoading(false);
    }
  }

  function startEdit(row: Row) {
    setForm({ ...row, studentId: row.student?.id || row.studentId });
    setEditingId(row.id);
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
      await QuranAPI.delete(deleteId);
      await load();
    } finally {
      setLoading(false);
      setShowDeleteAlert(false);
      setDeleteId(null);
    }
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t('quran')}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={() => { setForm({}); setEditingId(null); setShowModal(true); }}>
              <IonIcon icon={add} />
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
          {paginated.map((r) => (
            <IonItem key={r.id} lines="full">
              <IonLabel>
                <div><strong>{r.student ? `${r.student.firstName} ${r.student.lastName}` : `#${r.studentId}`}</strong></div>
                <div>{r.surah}: {r.fromAyah} → {r.toAyah}</div>
                {r.notes && <div>{r.notes}</div>}
                {r.recordedAt && <div style={{ fontSize: '0.9em', color: '#666' }}>{new Date(r.recordedAt).toLocaleString()}</div>}
              </IonLabel>
              <IonButtons slot="end">
                <IonButton 
                  fill="clear" 
                  color="primary"
                  onClick={() => startEdit(r)}
                  title={t('edit')}
                >
                  <IonIcon icon={pencil} slot="icon-only" />
                </IonButton>
                <IonButton 
                  fill="clear" 
                  color="danger" 
                  onClick={() => startDelete(r.id)}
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
              <IonTitle>{editingId ? t('editQuran') : t('addQuran')}</IonTitle>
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
                label={t('surah')}
                value={form.surah}
                onIonInput={(e) => setForm({ ...form, surah: e.detail.value || '' })}
              />
              <IonInput
                type="number"
                label={t('fromAyah')}
                value={form.fromAyah as any}
                onIonInput={(e) => setForm({ ...form, fromAyah: Number(e.detail.value) })}
              />
              <IonInput
                type="number"
                label={t('toAyah')}
                value={form.toAyah as any}
                onIonInput={(e) => setForm({ ...form, toAyah: Number(e.detail.value) })}
              />
              <IonInput
                label={t('note')}
                value={form.notes}
                onIonInput={(e) => setForm({ ...form, notes: e.detail.value || '' })}
              />
              <IonButton onClick={submit} disabled={loading || !form.studentId || !form.surah || !form.fromAyah || !form.toAyah}>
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
