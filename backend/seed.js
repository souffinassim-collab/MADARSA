const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Remplissage de la base de données...\n');

  // Vérifier la connexion à la base de données
  try {
    await prisma.$connect();
    console.log('✅ Connexion à la base de données réussie\n');
  } catch (error) {
    console.error('❌ Erreur de connexion à la base de données:');
    console.error('   - Vérifiez que MySQL est démarré');
    console.error('   - Vérifiez votre fichier .env (DATABASE_URL)');
    console.error('   - Vérifiez que la base de données "madarsa" existe');
    throw error;
  }

  // Nettoyer les données existantes (optionnel - commentez si vous voulez garder les données existantes)
  try {
    console.log('🧹 Nettoyage des données existantes...');
    await prisma.quranprogress.deleteMany({});
    await prisma.attendance.deleteMany({});
    await prisma.payment.deleteMany({});
    await prisma.student.deleteMany({});
    await prisma.teacher.deleteMany({});
    console.log('✅ Données existantes supprimées\n');
  } catch (error) {
    console.log('⚠️  Aucune donnée existante à supprimer (ou erreur lors du nettoyage)\n');
  }

  // Créer des étudiants
  const students = await Promise.all([
    prisma.student.create({
      data: {
        firstName: 'Ahmed',
        lastName: 'Benali',
        phone: '0555123456',
        guardianName: 'Mohamed Benali'
      }
    }),
    prisma.student.create({
      data: {
        firstName: 'Fatima',
        lastName: 'Bouaziz',
        phone: '0555234567',
        guardianName: 'Ali Bouaziz'
      }
    }),
    prisma.student.create({
      data: {
        firstName: 'Omar',
        lastName: 'Khelifi',
        phone: '0555345678',
        guardianName: 'Hassan Khelifi'
      }
    }),
    prisma.student.create({
      data: {
        firstName: 'Aicha',
        lastName: 'Mansouri',
        phone: '0555456789',
        guardianName: 'Youssef Mansouri'
      }
    }),
    prisma.student.create({
      data: {
        firstName: 'Youssef',
        lastName: 'Touati',
        phone: '0555567890',
        guardianName: 'Said Touati'
      }
    })
  ]);

  console.log(`✅ ${students.length} étudiants créés`);

  // Créer des professeurs
  const teachers = await Promise.all([
    prisma.teacher.create({
      data: {
        firstName: 'Cheikh',
        lastName: 'Amrani',
        phone: '0555111111'
      }
    }),
    prisma.teacher.create({
      data: {
        firstName: 'Cheikha',
        lastName: 'Bouhafs',
        phone: '0555222222'
      }
    }),
    prisma.teacher.create({
      data: {
        firstName: 'Cheikh',
        lastName: 'Dridi',
        phone: '0555333333'
      }
    })
  ]);

  console.log(`✅ ${teachers.length} professeurs créés`);

  // Créer des présences
  const today = new Date();
  const attendances = [];
  
  for (let i = 0; i < 20; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const student = students[Math.floor(Math.random() * students.length)];
    const teacher = teachers[Math.floor(Math.random() * teachers.length)];
    const statuses = ['PRESENT', 'ABSENT', 'LATE'];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    
    attendances.push(
      prisma.attendance.create({
        data: {
          studentId: student.id,
          teacherId: teacher.id,
          status,
          delayMin: status === 'LATE' ? Math.floor(Math.random() * 30) : 0,
          date
        }
      })
    );
  }

  await Promise.all(attendances);
  console.log(`✅ ${attendances.length} présences créées`);

  // Créer des paiements
  const payments = [];
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;

  for (const student of students) {
    // Paiements pour les 3 derniers mois
    for (let m = 0; m < 3; m++) {
      const month = currentMonth - m;
      const year = month <= 0 ? currentYear - 1 : currentYear;
      const actualMonth = month <= 0 ? 12 + month : month;
      
      payments.push(
        prisma.payment.create({
          data: {
            studentId: student.id,
            amountDZD: 2000 + Math.floor(Math.random() * 1000),
            month: actualMonth,
            year,
            method: ['CASH', 'CARD', 'TRANSFER'][Math.floor(Math.random() * 3)],
            note: `Paiement ${actualMonth}/${year}`
          }
        })
      );
    }
  }

  await Promise.all(payments);
  console.log(`✅ ${payments.length} paiements créés`);

  // Créer des progrès Coran
  const surahs = ['Al-Fatiha', 'Al-Baqarah', 'Ali Imran', 'An-Nisa', 'Al-Maidah', 'Al-Anam'];
  const quranProgress = [];

  for (const student of students) {
    for (let i = 0; i < 3; i++) {
      const surah = surahs[Math.floor(Math.random() * surahs.length)];
      const fromAyah = Math.floor(Math.random() * 50) + 1;
      const toAyah = fromAyah + Math.floor(Math.random() * 20) + 1;
      
      quranProgress.push(
        prisma.quranprogress.create({
          data: {
            studentId: student.id,
            surah,
            fromAyah,
            toAyah,
            notes: `Mémorisation ${surah}`
          }
        })
      );
    }
  }

  await Promise.all(quranProgress);
  console.log(`✅ ${quranProgress.length} progrès Coran créés`);

  console.log('\n✨ Base de données remplie avec succès !');
}

main()
  .catch((e) => {
    console.error('❌ Erreur:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

