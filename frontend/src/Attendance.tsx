import { useEffect, useState } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel,
  IonInput, IonSelect, IonSelectOption, IonButton, IonModal, IonButtons, IonIcon,
  IonSearchbar, IonAlert, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonDatetime
} from '@ionic/react';
import { pencil, trash, add, download } from 'ionicons/icons';
import { AttendanceAPI, StudentsAPI, TeachersAPI } from './services';
import { useTranslation } from 'react-i18next';
import { exportToExcel, exportToPDF } from './exportUtils';

type AttendanceRow = {
  id: number;
  date: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE';
  delayMin: number;
  student: any;
  teacher?: any;
};

type Student = { id: number; firstName: string; lastName: string };
type Teacher = { id: number; firstName: string; lastName: string };

export default function Attendance() {
  const { t } = useTranslation();
  const [rows, setRows] = useState<AttendanceRow[]>([]);
  const [filtered, setFiltered] = useState<AttendanceRow[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [form, setForm] = useState<Partial<AttendanceRow>>({ status: 'PRESENT', delayMin: 0 });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  async function load() {
    const [a, s, t] = await Promise.all([AttendanceAPI.list(), StudentsAPI.list(), TeachersAPI.list()]);
    setRows(a as any);
    setStudents(s as any);
    setTeachers(t as any);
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
        const teacherName = r.teacher ? `${r.teacher.firstName} ${r.teacher.lastName}`.toLowerCase() : '';
        return studentName.includes(q) ||
          teacherName.includes(q) ||
          r.status.toLowerCase().includes(q) ||
          new Date(r.date).toLocaleString().toLowerCase().includes(q);
      });
    }
    
    result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    setFiltered(result);
    setCurrentPage(1);
  }, [rows, search]);

  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  async function submit() {
    if (!form.studentId || !form.status) return;
    setLoading(true);
    try {
      if (editingId) {
        await AttendanceAPI.update(editingId, { ...form, delayMin: form.delayMin ?? 0 });
      } else {
        await AttendanceAPI.create({ ...form, delayMin: form.delayMin ?? 0 });
      }
      setForm({ status: 'PRESENT', delayMin: 0 });
      setEditingId(null);
      setShowModal(false);
      await load();
    } finally {
      setLoading(false);
    }
  }

  function startEdit(row: AttendanceRow) {
    setForm({ ...row, studentId: row.student?.id, teacherId: row.teacher?.id });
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
      await AttendanceAPI.delete(deleteId);
      await load();
    } finally {
      setLoading(false);
      setShowDeleteAlert(false);
      setDeleteId(null);
    }
  }

  function getStatusLabel(status: string) {
    return status === 'PRESENT' ? t('present') : status === 'ABSENT' ? t('absent') : t('late');
  }

  function handleExportExcel() {
    exportToExcel(
      filtered.map(r => ({
        studentName: r.student ? `${r.student.firstName} ${r.student.lastName}` : '',
        teacherName: r.teacher ? `${r.teacher.firstName} ${r.teacher.lastName}` : '',
        date: new Date(r.date).toLocaleString(),
        status: getStatusLabel(r.status),
        delayMin: r.delayMin
      })),
      'presences',
      [
        { key: 'studentName', label: t('students') },
        { key: 'teacherName', label: t('teachers') },
        { key: 'date', label: t('date') },
        { key: 'status', label: t('status') },
        { key: 'delayMin', label: t('delay') }
      ]
    );
  }

  function handleExportPDF() {
    exportToPDF(
      filtered.map(r => ({
        studentName: r.student ? `${r.student.firstName} ${r.student.lastName}` : '',
        teacherName: r.teacher ? `${r.teacher.firstName} ${r.teacher.lastName}` : '',
        date: new Date(r.date).toLocaleString(),
        status: getStatusLabel(r.status),
        delayMin: r.delayMin
      })),
      'presences',
      [
        { key: 'studentName', label: t('students') },
        { key: 'teacherName', label: t('teachers') },
        { key: 'date', label: t('date') },
        { key: 'status', label: t('status') },
        { key: 'delayMin', label: t('delay') }
      ],
      t('attendance')
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t('attendance')}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={() => { setForm({ status: 'PRESENT', delayMin: 0 }); setEditingId(null); setShowModal(true); }}>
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
          {paginated.map((r) => (
            <IonItem key={r.id} lines="full">
              <IonLabel>
                <div><strong>{r.student?.firstName} {r.student?.lastName}</strong> — {new Date(r.date).toLocaleString()}</div>
                <div>{getStatusLabel(r.status)}{r.delayMin ? ` (+${r.delayMin} ${t('delay')})` : ''}{r.teacher ? ` — ${r.teacher.firstName} ${r.teacher.lastName}` : ''}</div>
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
              <IonTitle>{editingId ? t('editAttendance') : t('addAttendance')}</IonTitle>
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
              <IonSelect
                label={t('teachers')}
                value={form.teacherId}
                onIonChange={(e) => setForm({ ...form, teacherId: e.detail.value ? Number(e.detail.value) : undefined })}
              >
                <IonSelectOption value={undefined}>—</IonSelectOption>
                {teachers.map(t => (
                  <IonSelectOption key={t.id} value={t.id}>{t.firstName} {t.lastName}</IonSelectOption>
                ))}
              </IonSelect>
              <IonSelect
                label={t('status')}
                value={form.status}
                onIonChange={(e) => setForm({ ...form, status: e.detail.value })}
              >
                <IonSelectOption value="PRESENT">{t('present')}</IonSelectOption>
                <IonSelectOption value="ABSENT">{t('absent')}</IonSelectOption>
                <IonSelectOption value="LATE">{t('late')}</IonSelectOption>
              </IonSelect>
              <IonInput
                type="number"
                label={t('delay')}
                value={form.delayMin as any}
                onIonInput={(e) => setForm({ ...form, delayMin: Number(e.detail.value) })}
              />
              <IonDatetime
                presentation="date-time"
                value={form.date}
                onIonChange={(e) => setForm({ ...form, date: e.detail.value as string })}
              />
              <IonButton onClick={submit} disabled={loading || !form.studentId || !form.status}>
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
