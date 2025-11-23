import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const LoreCard = ({ faction }) => {
    const { name, description, regions = [], champions = [], image } = faction;

    return (
        <Card>
            {image && <Card.Img variant="top" src={`/lore/${image}`} alt={name} />}
            <Card.Body>
                <Card.Title>{name}</Card.Title>
                <Card.Text>{description}</Card.Text>
                <Card.Text>
                    <strong>Régions:</strong> {regions.map((region, index) => (
                        <span key={index}>
                            <Link className='lore-lien' to={`/regions/${region}`}>{region}</Link>
                            {index < regions.length - 1 ? ', ' : ''}
                        </span>
                    ))}
                </Card.Text>
                <Card.Text>
                    <strong>Champions:</strong> {champions.map((champion, index) => (
                        <span key={index}>
                            <Link className='lore-lien' to={`/champions/${champion}`}>{champion}</Link>
                            {index < champions.length - 1 ? ', ' : ''}
                        </span>
                    ))}
                </Card.Text>
            </Card.Body>
        </Card>
    );
};

export default LoreCard;
