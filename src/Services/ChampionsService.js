import axios from "axios";

// Variables simples pour le cache en mémoire
let version = null;
// Cache pour la liste des champions
let championsList = null;
// Cache pour les détails des champions
const detailsCache = {}; 

// Récupère la dernière version du jeu
async function getLatestVersion() {
    if (version) return version;

    try {
        const response = await axios.get('https://ddragon.leagueoflegends.com/api/versions.json');
        // On prend la première version comme étant la plus récente
        version = response.data[0];
        return version;
    } catch (error) {
        console.error("Erreur version API", error);
        return "15.21.1"; // Version de secours
    }
}

// Récupère la liste de tous les champions
async function getChampions() {
    if (championsList) return championsList;
    // On récupère la dernière version
    const v = await getLatestVersion();
    // On stocke la réponse complète pour compatibilité avec vos pages existantes
    championsList = await axios.get(`https://ddragon.leagueoflegends.com/cdn/${v}/data/fr_FR/champion.json`);
    return championsList;
}

// Récupère les détails d'un champion spécifique
async function getChampionDetails(id) {
    // 1. Supprime tout caractère qui n'est ni une lettre minuscule, ni un chiffre
    const normalize = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, '');
    const targetId = normalize(id);

    // 2. On récupère la liste pour trouver le VRAI ID attendu par l'API (ex: "Wukong" -> "MonkeyKing")
    const listResponse = await getChampions();
    const realId = Object.keys(listResponse.data.data).find(key => normalize(key) === targetId) || id;

    // 3. Si on l'a déjà en cache, on le retourne
    if (detailsCache[realId]) return detailsCache[realId];

    // 4. Sinon on fait l'appel API
    const v = await getLatestVersion();
    const response = await axios.get(`https://ddragon.leagueoflegends.com/cdn/${v}/data/fr_FR/champion/${realId}.json`);

    // 5. On met en cache et on retourne
    detailsCache[realId] = response;
    return response;
}

export default {
    getChampions,
    getChampionDetails,
    getLatestVersion
};