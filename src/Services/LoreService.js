import axios from "axios";

function getLores(){
    return axios.get('/lore/lore.json');
};

export default {
    getLores
};