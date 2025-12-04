import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  fr: {
    translation: {
      appName: 'MADARSA',
      home: 'Accueil',
      students: 'Étudiants',
      teachers: 'Professeurs',
      payments: 'Paiements',
      attendance: 'Présences',
      quran: 'Avancement Coran',
      // Actions
      add: 'Ajouter',
      edit: 'Modifier',
      delete: 'Supprimer',
      save: 'Enregistrer',
      cancel: 'Annuler',
      search: 'Rechercher',
      export: 'Exporter',
      exportExcel: 'Exporter Excel',
      exportPDF: 'Exporter PDF',
      // Students
      firstName: 'Prénom',
      lastName: 'Nom',
      phone: 'Téléphone',
      guardianName: 'Nom du tuteur',
      addStudent: 'Ajouter un étudiant',
      editStudent: 'Modifier l\'étudiant',
      deleteStudent: 'Supprimer l\'étudiant',
      // Teachers
      addTeacher: 'Ajouter un professeur',
      editTeacher: 'Modifier le professeur',
      deleteTeacher: 'Supprimer le professeur',
      // Payments
      amount: 'Montant',
      month: 'Mois',
      year: 'Année',
      method: 'Méthode',
      note: 'Note',
      paidAt: 'Payé le',
      addPayment: 'Ajouter un paiement',
      editPayment: 'Modifier le paiement',
      deletePayment: 'Supprimer le paiement',
      cash: 'Espèces',
      card: 'Carte',
      transfer: 'Virement',
      // Attendance
      date: 'Date',
      status: 'Statut',
      delay: 'Retard (min)',
      present: 'Présent',
      absent: 'Absent',
      late: 'En retard',
      addAttendance: 'Ajouter une présence',
      editAttendance: 'Modifier la présence',
      deleteAttendance: 'Supprimer la présence',
      // Quran
      surah: 'Sourate',
      fromAyah: 'De (Ayah)',
      toAyah: 'À (Ayah)',
      recordedAt: 'Enregistré le',
      addQuran: 'Ajouter un progrès',
      editQuran: 'Modifier le progrès',
      deleteQuran: 'Supprimer le progrès',
      // Common
      loading: 'Chargement...',
      noData: 'Aucune donnée',
      confirmDelete: 'Êtes-vous sûr de vouloir supprimer ?',
      // Language
      language: 'Langue',
      french: 'Français',
      arabic: 'العربية',
      theme: 'Thème',
      // Pagination
      page: 'Page',
      of: 'sur',
      itemsPerPage: 'Éléments par page',
      // Sort
      sortBy: 'Trier par',
      sortAsc: 'Croissant',
      sortDesc: 'Décroissant'
    }
  },
  ar: {
    translation: {
      appName: 'مدرسة',
      home: 'الرئيسية',
      students: 'الطلاب',
      teachers: 'الأساتذة',
      payments: 'الدفعات',
      attendance: 'الحضور',
      quran: 'تقدم القرآن',
      // Actions
      add: 'إضافة',
      edit: 'تعديل',
      delete: 'حذف',
      save: 'حفظ',
      cancel: 'إلغاء',
      search: 'بحث',
      export: 'تصدير',
      exportExcel: 'تصدير Excel',
      exportPDF: 'تصدير PDF',
      // Students
      firstName: 'الاسم',
      lastName: 'اللقب',
      phone: 'الهاتف',
      guardianName: 'اسم الوالي',
      addStudent: 'إضافة طالب',
      editStudent: 'تعديل الطالب',
      deleteStudent: 'حذف الطالب',
      // Teachers
      addTeacher: 'إضافة أستاذ',
      editTeacher: 'تعديل الأستاذ',
      deleteTeacher: 'حذف الأستاذ',
      // Payments
      amount: 'المبلغ',
      month: 'الشهر',
      year: 'السنة',
      method: 'الطريقة',
      note: 'ملاحظة',
      paidAt: 'تاريخ الدفع',
      addPayment: 'إضافة دفعة',
      editPayment: 'تعديل الدفعة',
      deletePayment: 'حذف الدفعة',
      cash: 'نقد',
      card: 'بطاقة',
      transfer: 'تحويل',
      // Attendance
      date: 'التاريخ',
      status: 'الحالة',
      delay: 'التأخير (دقيقة)',
      present: 'حاضر',
      absent: 'غائب',
      late: 'متأخر',
      addAttendance: 'إضافة حضور',
      editAttendance: 'تعديل الحضور',
      deleteAttendance: 'حذف الحضور',
      // Quran
      surah: 'السورة',
      fromAyah: 'من (آية)',
      toAyah: 'إلى (آية)',
      recordedAt: 'تاريخ التسجيل',
      addQuran: 'إضافة تقدم',
      editQuran: 'تعديل التقدم',
      deleteQuran: 'حذف التقدم',
      // Common
      loading: 'جاري التحميل...',
      noData: 'لا توجد بيانات',
      confirmDelete: 'هل أنت متأكد من الحذف؟',
      // Language
      language: 'اللغة',
      french: 'Français',
      arabic: 'العربية',
      theme: 'المظهر',
      // Pagination
      page: 'صفحة',
      of: 'من',
      itemsPerPage: 'عنصر في الصفحة',
      // Sort
      sortBy: 'ترتيب حسب',
      sortAsc: 'تصاعدي',
      sortDesc: 'تنازلي'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'fr',
    supportedLngs: ['fr','ar'],
    interpolation: { escapeValue: false }
  });

export default i18n;
