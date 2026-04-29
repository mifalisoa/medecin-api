/**
 * Interface représentant la structure d'un Médecin dans notre système.
 * Le "?" sur l'id signifie qu'il est optionnel (utile lors de la création 
 * car c'est MySQL qui génère l'ID via AUTO_INCREMENT).
 */
export interface Medecin {
    id?: number;
    nom: string;
    nb_jours: number;
    taux_journalier: number;
    prestation?: number; // Champ calculé (nb_jours * taux_journalier)
}

/**
 * Note de mentor : 
 * Bien que MySQL puisse calculer la prestation avec un "AS prestation" dans la requête SQL,
 * définir ce champ dans l'interface permet à TypeScript de valider son utilisation 
 * partout dans ton code backend.
 */