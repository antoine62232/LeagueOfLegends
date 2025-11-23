import axios from 'axios';

function getQuiz() {
    return axios.get('/quiz.json');
}

export default {
    getQuiz
};