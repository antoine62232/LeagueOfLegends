import { Card, Button } from 'react-bootstrap';

/**
 * Ce composant affiche une question de quiz et gère le formulaire
 * de saisie pour la réponse de l'utilisateur.
 * * Il reçoit toutes les données nécessaires et les fonctions de gestion 
 * de la page QuizPage parente.
 */
const QuizCard = ({
    question,
    questionNumber,
    totalQuestions,
    handleAnswerSubmit
}) => {
    // Les props sont directement déstructurées ci-dessus.

    return (
        <Card className="p-4 shadow">
            <Card.Header className="bg-dark text-warning">
                Question {questionNumber} sur {totalQuestions}
            </Card.Header>
            <Card.Body>
                <Card.Title as="h3" className="mb-4">
                    {question.question}
                </Card.Title>
                <Card.Text className="text-muted">
                    Catégorie : {question.categorie}
                </Card.Text>

                <div className="d-grid gap-3 mt-4">
                    {question.options.map((option, index) => (
                        <Button
                            key={index}
                            variant="outline-dark"
                            size="lg"
                            onClick={() => handleAnswerSubmit(option)}
                            className="text-start"
                        >
                            {option}
                        </Button>
                    ))}
                </div>
            </Card.Body>
        </Card>
    );
};

export default QuizCard;