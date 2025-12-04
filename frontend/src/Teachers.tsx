import { useEffect, useState } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel,
  IonInput, IonButton, IonModal, IonButtons, IonIcon, IonSearchbar, IonSelect, IonSelectOption,
  IonAlert, IonCard, IonCardHeader, IonCardTitle, IonCardContent
} from '@ionic/react';
import { pencil, trash, add, download } from 'ionicons/icons';
import { TeachersAPI } from './services';
import { useTranslation } from 'react-i18next';
import { exportToExcel, exportToPDF } from './exportUtils';

type Teacher = {
  id: number;
  firstName: string;
  lastName: string;
  phone?: string;
  createdAt?: string;
};

export default function Teachers() {
  const { t } = useTranslation();
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [filtered, setFiltered] = useState<Teacher[]>([]);
  const [form, setForm] = useState<Partial<Teacher>>({ firstName: '', lastName: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'created'>('created');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  async function load() {
    const data = await TeachersAPI.list();
    setTeachers(data as Teacher[]);
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    let result = [...teachers];
    
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(t => 
        t.firstName.toLowerCase().includes(q) ||
        t.lastName.toLowerCase().includes(q) ||
        t.phone?.toLowerCase().includes(q)
      );
    }
    
    result.sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'name') {
        cmp = `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
      } else {
        const aDate = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const bDate = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        cmp = aDate - bDate;
      }
      return sortOrder === 'asc' ? cmp : -cmp;
    });
    
    setFiltered(result);
    setCurrentPage(1);
  }, [teachers, search, sortBy, sortOrder]);

  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  async function submit() {
    if (!form.firstName || !form.lastName) return;
    setLoading(true);
    try {
      if (editingId) {
        await TeachersAPI.update(editingId, form);
      } else {
        await TeachersAPI.create(form);
      }
      setForm({ firstName: '', lastName: '', phone: '' });
      setEditingId(null);
      setShowModal(false);
      await load();
    } finally {
      setLoading(false);
    }
  }

  function startEdit(teacher: Teacher) {
    setForm({ ...teacher });
    setEditingId(teacher.id);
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
      await TeachersAPI.delete(deleteId);
      await load();
    } finally {
      setLoading(false);
      setShowDeleteAlert(false);
      setDeleteId(null);
    }
  }

  function handleExportExcel() {
    exportToExcel(
      filtered,
      'professeurs',
      [
        { key: 'firstName', label: t('firstName') },
        { key: 'lastName', label: t('lastName') },
        { key: 'phone', label: t('phone') }
      ]
    );
  }

  function handleExportPDF() {
    exportToPDF(
      filtered,
      'professeurs',
      [
        { key: 'firstName', label: t('firstName') },
        { key: 'lastName', label: t('lastName') },
        { key: 'phone', label: t('phone') }
      ],
      t('teachers')
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t('teachers')}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={() => { setForm({ firstName: '', lastName: '' }); setEditingId(null); setShowModal(true); }}>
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
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <IonSelect value={sortBy} onIonChange={(e) => setSortBy(e.detail.value)} label={t('sortBy')}>
                <IonSelectOption value="name">{t('firstName')} / {t('lastName')}</IonSelectOption>
                <IonSelectOption value="created">{t('date')}</IonSelectOption>
              </IonSelect>
              <IonSelect value={sortOrder} onIonChange={(e) => setSortOrder(e.detail.value)}>
                <IonSelectOption value="asc">{t('sortAsc')}</IonSelectOption>
                <IonSelectOption value="desc">{t('sortDesc')}</IonSelectOption>
              </IonSelect>
            </div>
          </IonCardContent>
        </IonCard>

        <IonList>
          {paginated.map((t) => (
            <IonItem key={t.id} lines="full">
              <IonLabel>
                <div><strong>{t.firstName} {t.lastName}</strong></div>
                {t.phone && <div>{t('phone')}: {t.phone}</div>}
              </IonLabel>
              <IonButtons slot="end">
                <IonButton 
                  fill="clear" 
                  color="primary"
                  onClick={() => startEdit(t)}
                  title={t('edit')}
                >
                  <IonIcon icon={pencil} slot="icon-only" />
                </IonButton>
                <IonButton 
                  fill="clear" 
                  color="danger" 
                  onClick={() => startDelete(t.id)}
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
              <IonTitle>{editingId ? t('editTeacher') : t('addTeacher')}</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setShowModal(false)}>{t('cancel')}</IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <div style={{ display: 'grid', gap: 16 }}>
              <IonInput
                label={t('firstName')}
                value={form.firstName}
                onIonInput={(e) => setForm({ ...form, firstName: e.detail.value || '' })}
              />
              <IonInput
                label={t('lastName')}
                value={form.lastName}
                onIonInput={(e) => setForm({ ...form, lastName: e.detail.value || '' })}
              />
              <IonInput
                label={t('phone')}
                value={form.phone}
                onIonInput={(e) => setForm({ ...form, phone: e.detail.value || '' })}
              />
              <IonButton onClick={submit} disabled={loading || !form.firstName || !form.lastName}>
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
