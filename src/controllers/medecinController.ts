import { Request, Response } from 'express';
import { Medecin } from '../models/Medecin.js';
// Importation des fonctions du service
import { 
    findAllMedecins, 
    createNewMedecin, 
    updateMedecinById, 
    deleteMedecinById 
} from '../services/medecinService.js';

export const getMedecins = async (req: Request, res: Response) => {
    try {
        const rows = await findAllMedecins();
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la récupération", error });
    }
};

export const createMedecin = async (req: Request, res: Response) => {
    console.log('📦 req.body reçu :', req.body);
    try {
        const medecinData: Medecin = req.body;
        const insertId = await createNewMedecin(medecinData);
        res.status(201).json({ message: "Médecin ajouté avec succès", id: insertId });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de l'ajout", error });
    }
};

export const updateMedecin = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const medecinData: Medecin = req.body; 
        await updateMedecinById(Number(id), medecinData);
        res.json({ message: "Médecin mis à jour" });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la modification", error });
    }
};

export const deleteMedecin = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await deleteMedecinById(Number(id));
        res.json({ message: "Médecin supprimé" });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la suppression", error });
    }
};