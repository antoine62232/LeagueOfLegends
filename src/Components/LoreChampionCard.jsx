import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const LoreChampionCard = ({ champion }) => {
    const { id, name, title, background, region, faction, image } = champion;

    return (
        <Card>
            {image && <Card.Img variant="top" src={`/lore/${image}`} alt={name} />}
            <Card.Body>
                <Card.Title>
                    <Link className='lore-lien' to={`/champions/${id}`}>{name}</Link>
                </Card.Title>
                {title && <Card.Subtitle className="mb-2 text-muted">{title}</Card.Subtitle>}
                <Card.Text style={{ maxHeight: 120, overflowY: 'auto' }}>{background}</Card.Text>
                <Card.Text >
                    <strong>Region:</strong> <Link className='lore-lien' to={`/regions/${region}`}>{region}</Link>
                </Card.Text>
                <Card.Text>
                    <strong>Faction:</strong> {faction}
                </Card.Text>
            </Card.Body>
        </Card>
    );
};

export default LoreChampionCard;
