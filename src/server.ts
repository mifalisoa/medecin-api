import app from './app.js';

const PORT = process.env.PORT || 3076;

app.listen(PORT, () => {
    console.log(`
🚀 Serveur démarré avec succès !
📡 URL : http://localhost:${PORT}
📂 Endpoint : http://localhost:${PORT}/api/medecins
    `);
});