const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');

console.log('🔧 Correction du fichier .env...\n');

// Lire le fichier .env s'il existe
let envContent = '';
if (fs.existsSync(envPath)) {
  envContent = fs.readFileSync(envPath, 'utf-8');
  console.log('📄 Fichier .env trouvé');
} else {
  console.log('📄 Création d\'un nouveau fichier .env');
}

// Corriger le format DATABASE_URL
let corrected = false;

// Remplacer mysql://root:@ par mysql://root@
if (envContent.includes('mysql://root:@')) {
  envContent = envContent.replace(/mysql:\/\/root:@/g, 'mysql://root@');
  corrected = true;
  console.log('✅ Format DATABASE_URL corrigé (suppression du : vide)');
}

// Si DATABASE_URL n'existe pas, l'ajouter
if (!envContent.includes('DATABASE_URL=')) {
  envContent += '\nDATABASE_URL="mysql://root@localhost:3306/madarsa"\n';
  corrected = true;
  console.log('✅ DATABASE_URL ajouté');
}

// Écrire le fichier corrigé
fs.writeFileSync(envPath, envContent, 'utf-8');

if (corrected) {
  console.log('\n✨ Fichier .env corrigé !');
  console.log('\n📝 Contenu du fichier .env :');
  console.log('─'.repeat(50));
  console.log(envContent);
  console.log('─'.repeat(50));
  console.log('\n💡 Si vous avez un mot de passe pour root, modifiez la ligne :');
  console.log('   DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/madarsa"');
} else {
  console.log('✅ Le fichier .env est déjà correct');
}

console.log('\n🔄 N\'oubliez pas de :');
console.log('   1. Régénérer Prisma : npx prisma generate');
console.log('   2. Redémarrer le serveur : npm run dev');

