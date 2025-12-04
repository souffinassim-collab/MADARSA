import { useEffect, useState } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel,
  IonInput, IonButton, IonModal, IonButtons, IonIcon, IonSearchbar, IonSelect, IonSelectOption,
  IonAlert, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonBadge, IonSpinner
} from '@ionic/react';
import { pencil, trash, add, download } from 'ionicons/icons';
import { StudentsAPI } from './services';
import { useTranslation } from 'react-i18next';
import { exportToExcel, exportToPDF } from './exportUtils';

type Student = {
  id: number;
  firstName: string;
  lastName: string;
  phone?: string;
  guardianName?: string;
  createdAt?: string;
};

export default function Students() {
  const { t } = useTranslation();
  const [students, setStudents] = useState<Student[]>([]);
  const [filtered, setFiltered] = useState<Student[]>([]);
  const [form, setForm] = useState<Partial<Student>>({ firstName: '', lastName: '' });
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
    try {
      setLoading(true);
      const data = await StudentsAPI.list();
      console.log('Étudiants chargés:', data);
      setStudents(data as Student[]);
    } catch (error: any) {
      console.error('Erreur lors du chargement des étudiants:', error);
      const errorMessage = error?.message || 'Erreur inconnue';
      if (errorMessage.includes('connexion') || errorMessage.includes('fetch')) {
        alert(
          '❌ Impossible de se connecter au serveur backend.\n\n' +
          'Vérifiez que :\n' +
          '1. Le serveur backend est démarré (port 4000)\n' +
          '2. MySQL est démarré\n' +
          '3. Le fichier .env est correctement configuré\n\n' +
          'Pour démarrer le backend :\n' +
          'cd backend && npm run dev'
        );
      } else {
        alert(`Erreur : ${errorMessage}`);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    let result = [...students];
    
    // Search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(s => 
        s.firstName.toLowerCase().includes(q) ||
        s.lastName.toLowerCase().includes(q) ||
        s.phone?.toLowerCase().includes(q) ||
        s.guardianName?.toLowerCase().includes(q)
      );
    }
    
    // Sort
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
  }, [students, search, sortBy, sortOrder]);

  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  async function submit() {
    if (!form.firstName || !form.lastName) return;
    setLoading(true);
    try {
      if (editingId) {
        await StudentsAPI.update(editingId, form);
      } else {
        await StudentsAPI.create(form);
      }
      setForm({ firstName: '', lastName: '', phone: '', guardianName: '' });
      setEditingId(null);
      setShowModal(false);
      await load();
    } finally {
      setLoading(false);
    }
  }

  function startEdit(student: Student) {
    setForm({ ...student });
    setEditingId(student.id);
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
      await StudentsAPI.delete(deleteId);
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
      'etudiants',
      [
        { key: 'firstName', label: t('firstName') },
        { key: 'lastName', label: t('lastName') },
        { key: 'phone', label: t('phone') },
        { key: 'guardianName', label: t('guardianName') }
      ]
    );
  }

  function handleExportPDF() {
    exportToPDF(
      filtered,
      'etudiants',
      [
        { key: 'firstName', label: t('firstName') },
        { key: 'lastName', label: t('lastName') },
        { key: 'phone', label: t('phone') },
        { key: 'guardianName', label: t('guardianName') }
      ],
      t('students')
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t('students')}</IonTitle>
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

        {loading && (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <IonSpinner />
            <p>{t('loading')}</p>
          </div>
        )}

        {!loading && filtered.length === 0 && students.length === 0 && (
          <IonCard style={{ margin: '20px', padding: '20px' }}>
            <IonCardContent>
              <div style={{ textAlign: 'center', color: '#666' }}>
                <p style={{ fontSize: '1.1em', fontWeight: 'bold', marginBottom: '10px' }}>
                  ⚠️ Aucune donnée disponible
                </p>
                <p style={{ fontSize: '0.9em', marginBottom: '15px' }}>
                  Le serveur backend n'est pas accessible.
                </p>
                <div style={{ textAlign: 'left', fontSize: '0.85em', background: '#f5f5f5', padding: '15px', borderRadius: '8px' }}>
                  <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>Pour résoudre :</p>
                  <ol style={{ marginLeft: '20px', lineHeight: '1.8' }}>
                    <li>Ouvrez un terminal dans le dossier <code>backend</code></li>
                    <li>Exécutez : <code>npm run dev</code></li>
                    <li>Vérifiez que MySQL est démarré : <code>net start MySQL80</code></li>
                    <li>Vérifiez l'URL : <a href="http://localhost:4000/health" target="_blank">http://localhost:4000/health</a></li>
                  </ol>
                  <p style={{ marginTop: '15px', fontSize: '0.9em' }}>
                    💡 <strong>Astuce :</strong> Utilisez le script <code>demarrer_serveurs.bat</code> à la racine du projet
                  </p>
                </div>
              </div>
            </IonCardContent>
          </IonCard>
        )}

        {!loading && filtered.length === 0 && students.length > 0 && (
          <div style={{ textAlign: 'center', padding: '20px' }}>{t('noData')}</div>
        )}

        {!loading && (
        <IonList>
          {paginated.map((s) => (
            <IonItem key={s.id} lines="full">
              <IonLabel>
                <div><strong>{s.firstName} {s.lastName}</strong></div>
                {s.phone && <div>{t('phone')}: {s.phone}</div>}
                {s.guardianName && <div>{t('guardianName')}: {s.guardianName}</div>}
              </IonLabel>
              <IonButtons slot="end">
                <IonButton 
                  fill="clear" 
                  color="primary"
                  onClick={() => startEdit(s)}
                  title={t('edit')}
                >
                  <IonIcon icon={pencil} slot="icon-only" />
                </IonButton>
                <IonButton 
                  fill="clear" 
                  color="danger" 
                  onClick={() => startDelete(s.id)}
                  title={t('delete')}
                >
                  <IonIcon icon={trash} slot="icon-only" />
                </IonButton>
              </IonButtons>
            </IonItem>
          ))}
        </IonList>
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
              <IonTitle>{editingId ? t('editStudent') : t('addStudent')}</IonTitle>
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
              <IonInput
                label={t('guardianName')}
                value={form.guardianName}
                onIonInput={(e) => setForm({ ...form, guardianName: e.detail.value || '' })}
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
