import { useState, useEffect } from 'react';
import { Container, Card, Button } from 'react-bootstrap';
import QuizService from "../Services/QuizService";
import QuizCard from '../Components/QuizCard';

const QuizPage = () => {
    
    const [quiz, setQuiz] = useState(null);

    // États spécifiques au jeu (score, progression...)
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [userAnswer, setUserAnswer] = useState('');
    const [quizFinished, setQuizFinished] = useState(false);

    // Fonction pour réinitialiser le quiz
    const resetQuiz = () => {
        setScore(0);
        setCurrentQuestionIndex(0);
        setUserAnswer('');
        setQuizFinished(false);
    };
    // Fonction pour charger les données du quiz
    const fetchQuiz = async () => {
        const response = await QuizService.getQuiz();
        setQuiz(response.data);
    };

    useEffect(() => {
        fetchQuiz();
    }, []);
    // Gestion de la soumission d'une réponse
    const handleAnswerSubmit = (selectedOption) => {
        if (!quiz || !quiz.questions) return;
        // Vérification de la réponse
        const currentQuestion = quiz.questions[currentQuestionIndex];
        if (selectedOption === currentQuestion.reponseCorrecte) {
            setScore(score + 1);
        }
        // Passage à la question suivante ou fin du quiz
        const nextQuestionIndex = currentQuestionIndex + 1;
        if (nextQuestionIndex < quiz.questions.length) {
            setCurrentQuestionIndex(nextQuestionIndex);
            setUserAnswer(''); 
        } else {
            setQuizFinished(true);
        }
    };

    // Tant que le fetch n'est pas fini, 'quiz' est null.
    if (!quiz) return null;

    // Rendu si le quiz est terminé
    if (quizFinished) {
        const totalQuestions = quiz.questions.length;
        return (
            <Container className="text-center">
                <h1>Quiz terminé !</h1>
                <Card className="mt-4 p-4 shadow">
                    <Card.Title as="h2">🎉 Félicitations ! 🎉</Card.Title>
                    <Card.Text style={{ fontSize: '1.5rem', marginTop: '1rem' }}>
                        Votre score final est de : <strong className="text-success">{score} / {totalQuestions}</strong>
                    </Card.Text>
                    <Button variant="outline-dark" className="mt-3" onClick={resetQuiz}>
                        Recommencer le Quiz
                    </Button>
                </Card>
            </Container>
        );
    }

    // Rendu du quiz en cours
    const currentQuestion = quiz.questions[currentQuestionIndex];
    const questionNumber = currentQuestionIndex + 1;
    const totalQuestions = quiz.questions.length;

    return (
        <>
            <h1 style={{ fontFamily: "Cinzel", textAlign: "center", marginBottom: '3rem', background: "radial-gradient(circle, #FFFFFF 0%, #F0F0F0 75%)", padding: "20px 0", width: "100%" }}>
                {quiz.titreQuiz}
            </h1>
            <p className="resume-page">
                Testez vos connaissances sur le vaste univers de League of Legends et de Runeterra ! Des champions à l'histoire des Factions en passant par les événements légendaires, mettez votre expertise à l'épreuve.
                <br />
                Répondez correctement à toutes les questions pour prouver que vous êtes un véritable Maître du Lore. Bonne chance !
            </p>
            <Container className="pt-5 pb-5" style={{ maxWidth: '800px' }}>
                <QuizCard
                    question={currentQuestion}
                    questionNumber={questionNumber}
                    totalQuestions={totalQuestions}
                    userAnswer={userAnswer}
                    setUserAnswer={setUserAnswer}
                    handleAnswerSubmit={handleAnswerSubmit}
                />
            </Container>
        </>
    );
};

export default QuizPage;