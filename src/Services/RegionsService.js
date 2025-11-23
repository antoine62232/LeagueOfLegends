import axios from "axios";

// Récupère toutes les régions
function getRegions() {
    return axios.get('/regions.json');
}

// Récupère une région spécifique par son ID ou son Nom
async function getRegionById(id) {
    // On récupère toutes les données
    const response = await getRegions();
    const regionsArray = Object.values(response.data);

    // Fonction pour nettoyer le texte (minuscules + sans caractères spéciaux)
    const clean = (text) => String(text).toLowerCase().replace(/[^a-z0-9]/g, '');

    const targetId = clean(id);

    // On cherche la région correspondante
    return regionsArray.find(region => 
        clean(region.id) === targetId || 
        clean(region.nom) === targetId
    );
}

export default {
    getRegions,
    getRegionById
};