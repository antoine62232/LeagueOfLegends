import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
    const { title, description, regions = [], date, image } = event;

    return (
        <Card>
            {image && <Card.Img variant="top" src={`/lore/${image}`} alt={title} />}
            <Card.Body>
                <Card.Title>{title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{date}</Card.Subtitle>
                <Card.Text>{description}</Card.Text>
                <Card.Text>
                    <strong>Régions:</strong> {regions.map((region, index) => (
                        <span key={index}>
                            <Link className='lore-lien' to={`/regions/${region}`}>{region}</Link>
                            {index < regions.length - 1 ? ', ' : ''}
                        </span>
                    ))}
                </Card.Text>
            </Card.Body>
        </Card>
    );
};

export default EventCard;
