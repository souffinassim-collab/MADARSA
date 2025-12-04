// Script pour tester la connexion MySQL
const mysql = require('mysql2/promise');

const configs = [
  { user: 'root', password: '' },
  { user: 'root', password: 'root' },
  { user: 'sfn', password: 'Caatsud2014' },
  { user: 'root', password: 'password' },
];

async function testConnection(config) {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      port: 3306,
      user: config.user,
      password: config.password,
      database: 'madarsa'
    });
    await connection.query('SELECT 1');
    await connection.end();
    return { success: true, config };
  } catch (error) {
    return { success: false, config, error: error.message };
  }
}

async function testAll() {
  console.log('Test des configurations MySQL...\n');
  for (const config of configs) {
    const result = await testConnection(config);
    if (result.success) {
      console.log(`✅ SUCCÈS avec: ${config.user} / ${config.password || '(vide)'}`);
      console.log(`   Utilise cette configuration dans .env:`);
      console.log(`   DATABASE_URL="mysql://${config.user}:${config.password}@localhost:3306/madarsa"\n`);
      return;
    } else {
      console.log(`❌ Échec avec: ${config.user} / ${config.password || '(vide)'} - ${result.error}\n`);
    }
  }
  console.log('Aucune configuration n\'a fonctionné. Vérifie tes identifiants MySQL.');
}

testAll();

