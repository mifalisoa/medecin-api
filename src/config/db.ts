import mysql from 'mysql2/promise';

// Création d'un "Pool" de connexion (plus performant qu'une connexion simple)
export const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '', // Par défaut vide sur XAMPP
    database: 'gestion_hopital',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Petit test de connexion pour nous rassurer
pool.getConnection()
    .then(conn => {
        console.log('✅ Connexion à MySQL réussie !');
        conn.release();
    })
    .catch(err => {
        console.error('❌ Erreur de connexion à MySQL :', err.message);
    });