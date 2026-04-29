import express from 'express';
import cors from 'cors';
import medecinRoutes from './routes/medecin.Routes.js';

const app = express();

// Middleware pour autoriser les requêtes venant d'ailleurs (utile pour Android)
app.use(cors());

// Middleware pour lire le corps des requêtes en JSON
app.use(express.json());

// Définition de la route de base pour les médecins
// Toutes tes routes seront accessibles via http://localhost:3000/api/medecins
app.use('/api/medecins', medecinRoutes);

// Route de test pour vérifier que le serveur répond
app.get('/', (req, res) => {
    res.send('API Gestion Hôpital en marche !');
});

export default app;