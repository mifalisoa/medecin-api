import { pool } from '../config/db.js';
import { Medecin } from '../models/Medecin.js';

// 1. Récupérer tous les médecins avec le calcul de prestation
export const findAllMedecins = async () => {
    const [rows] = await pool.query(
        'SELECT *, (nb_jours * taux_journalier) AS prestation FROM medecin'
    );
    return rows;
};

// 2. Créer un nouveau médecin
export const createNewMedecin = async (data: Medecin) => {
    const { nom, nb_jours, taux_journalier } = data;
    const [result]: any = await pool.query(
        'INSERT INTO medecin (nom, nb_jours, taux_journalier) VALUES (?, ?, ?)',
        [nom, nb_jours, taux_journalier]
    );
    return result.insertId;
};

// 3. Mettre à jour un médecin (C'est ici que l'erreur 2305 se règle)
export const updateMedecinById = async (id: number, data: Medecin) => {
    const { nom, nb_jours, taux_journalier } = data;
    await pool.query(
        'UPDATE medecin SET nom = ?, nb_jours = ?, taux_journalier = ? WHERE id = ?',
        [nom, nb_jours, taux_journalier, id]
    );
};

// 4. Supprimer un médecin (C'est ici que l'erreur 2305 se règle)
export const deleteMedecinById = async (id: number) => {
    await pool.query('DELETE FROM medecin WHERE id = ?', [id]);
};