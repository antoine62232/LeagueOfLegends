import axios from "axios";

function getChampionRelations(){
    return axios.get('/championsRelations.json');
}

export default {
    getChampionRelations
};