import { Card } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';

const LoreRegionCard = ({ region, isClickable = true }) => {
    const navigate = useNavigate();
    const imagePath = `/regions/${region.image}`;

    return (
        <Card
            onClick={() => isClickable && navigate('/regions/' + region.id)}
            style={{ cursor: isClickable ? 'pointer' : 'default' }}
        >
            {region.image && (
                <Card.Img variant="top" src={imagePath} alt={region.name} className="region-image" />
            )}
            <Card.Body>
                <Card.Title className="text-truncate">{region.name}</Card.Title>
                <Card.Text style={{ height: '80px', overflowY: 'auto' }}>{region.description}</Card.Text>
                {region.culture && (
                    <Card.Text>
                        <strong>Culture:</strong> {region.culture}
                    </Card.Text>
                )}
                {region.mysteries && (
                    <Card.Text>
                        <strong>Mystères:</strong> {region.mysteries}
                    </Card.Text>
                )}
                {(region.champions || []).length > 0 && (
                    <Card.Text>
                        <strong>Champions:</strong> {(region.champions || []).map((champion, index) => (
                            <span key={index} onClick={(e) => e.stopPropagation()}>
                                <Link className='lore-lien' to={`/champions/${champion}`}>{champion}</Link>
                                {index < region.champions.length - 1 ? ', ' : ''}
                            </span>
                        ))}
                    </Card.Text>
                )}
            </Card.Body>
        </Card>
    );
};

export default LoreRegionCard;
