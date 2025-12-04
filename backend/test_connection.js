const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function testConnection() {
  console.log('🔍 Test de connexion MySQL...\n');

  // Lire le fichier .env s'il existe
  const envPath = path.join(__dirname, '.env');
  let databaseUrl = process.env.DATABASE_URL;

  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    const match = envContent.match(/DATABASE_URL=["']?([^"'\n]+)["']?/);
    if (match) {
      databaseUrl = match[1];
      console.log('📄 Fichier .env trouvé');
    }
  }

  if (!databaseUrl) {
    console.log('❌ DATABASE_URL non trouvé dans .env ou variables d\'environnement');
    console.log('\n📝 Créez un fichier .env dans le dossier backend avec :');
    console.log('   DATABASE_URL="mysql://root@localhost:3306/madarsa"');
    console.log('   ou avec mot de passe :');
    console.log('   DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/madarsa"');
    return;
  }

  console.log('🔗 DATABASE_URL:', databaseUrl.replace(/:[^:@]+@/, ':****@')); // Masquer le mot de passe

  // Parser l'URL - gérer le cas avec ou sans mot de passe
  let urlMatch = databaseUrl.match(/mysql:\/\/([^:@]+)(?::([^@]+))?@([^:]+):(\d+)\/(.+)/);
  
  // Si le format est mysql://root:@host:port/db (avec : mais sans mot de passe)
  if (!urlMatch && databaseUrl.includes('://root:@')) {
    // Corriger en enlevant le : vide
    databaseUrl = databaseUrl.replace('://root:@', '://root@');
    urlMatch = databaseUrl.match(/mysql:\/\/([^:@]+)(?::([^@]+))?@([^:]+):(\d+)\/(.+)/);
  }
  
  if (!urlMatch) {
    console.log('❌ Format DATABASE_URL invalide');
    console.log('   Format actuel:', databaseUrl);
    console.log('   Format attendu: mysql://user:password@host:port/database');
    console.log('   ou sans mot de passe: mysql://user@host:port/database');
    return;
  }

  const [, user, password, host, port, database] = urlMatch;

  console.log('\n📋 Paramètres de connexion:');
  console.log('   Utilisateur:', user);
  console.log('   Mot de passe:', password ? '***' : '(aucun)');
  console.log('   Hôte:', host);
  console.log('   Port:', port);
  console.log('   Base de données:', database);
  console.log('\n🔌 Tentative de connexion...\n');

  // Tester différentes combinaisons
  const configs = [
    { user, password: password || undefined, host, port: parseInt(port), database },
    { user, password: '', host, port: parseInt(port), database },
    { user: 'root', password: undefined, host, port: parseInt(port), database },
    { user: 'root', password: '', host, port: parseInt(port), database },
  ];

  for (const config of configs) {
    try {
      const connection = await mysql.createConnection(config);
      console.log('✅ Connexion réussie avec:', {
        user: config.user,
        password: config.password ? '***' : '(aucun)',
        host: config.host,
        port: config.port,
        database: config.database
      });

      // Tester une requête simple
      const [rows] = await connection.execute('SELECT 1 as test');
      console.log('✅ Test de requête réussi');

      // Vérifier que la base existe
      const [dbs] = await connection.execute('SHOW DATABASES LIKE ?', [database]);
      if (dbs.length > 0) {
        console.log(`✅ La base de données "${database}" existe`);
      } else {
        console.log(`⚠️  La base de données "${database}" n'existe pas`);
      }

      // Vérifier les tables
      await connection.changeUser({ database });
      const [tables] = await connection.execute('SHOW TABLES');
      console.log(`✅ Tables trouvées: ${tables.length}`);
      if (tables.length > 0) {
        console.log('   Tables:', tables.map(t => Object.values(t)[0]).join(', '));
      }

      await connection.end();
      
      console.log('\n✨ Configuration correcte trouvée !');
      console.log('\n📝 Mettez à jour votre fichier .env avec :');
      const passwordPart = config.password ? `:${config.password}` : '';
      console.log(`   DATABASE_URL="mysql://${config.user}${passwordPart}@${config.host}:${config.port}/${config.database}"`);
      
      return;
    } catch (error) {
      // Continuer avec la prochaine configuration
      continue;
    }
  }

  console.log('❌ Aucune connexion réussie avec les configurations testées');
  console.log('\n💡 Suggestions :');
  console.log('   1. Vérifiez que MySQL est démarré');
  console.log('   2. Vérifiez le nom d\'utilisateur et le mot de passe');
  console.log('   3. Vérifiez que la base de données existe');
  console.log('   4. Essayez de vous connecter manuellement avec MySQL Workbench');
}

testConnection().catch(console.error);

