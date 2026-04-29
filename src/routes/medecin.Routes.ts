import { Router } from 'express';
import { 
    getMedecins, 
    createMedecin, 
    updateMedecin, 
    deleteMedecin 
} from '../controllers/medecinController.js';

const router = Router();

/**
 * Définition des routes CRUD pour les médecins
 * Ces routes seront préfixées (par exemple par /api) dans app.ts
 */

// Lire tous les médecins
router.get('/', getMedecins);

// Ajouter un nouveau médecin
router.post('/', createMedecin);

// Modifier un médecin via son ID
router.put('/:id', updateMedecin);

// Supprimer un médecin via son ID
router.delete('/:id', deleteMedecin);

export default router;