import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

/**
 * Composant pour afficher une carte de relation détaillée pour un champion.
 * @param {object} relationData - Les données de relation d'un champion spécifique.
 */
const RelationCard = ({ relationData }) => (
    <Card className="h-100 shadow-sm">
        <Card.Header as="h4" className="bg-dark text-warning"
            style={{ textAlign: "center", fontFamily: "Cinzel"}}>
            <Link className='lore-lien' to={`/champions/${relationData.championName}`}>
                {relationData.championName}
            </Link>
        </Card.Header>
        <Card.Body>
            {relationData.relations.map((relation, index) => (
                <div key={index} className="mb-3 border-start border-warning border-4 ps-3">
                    <Card.Subtitle className="mb-1 text-muted">
                        {relation.type} 👉​
                        <Link className='lore-lien' to={`/champions/${relation.targetName}`}>
                            {relation.targetName}
                        </Link>
                        👈​
                    </Card.Subtitle>
                    <p className="small mb-0 mt-2" style={{ textAlign: "justify" }}>
                        {relation.dynamic}
                    </p>
                    <p className="text-info small mt-1">
                        Focus: {Array.isArray(relation.focusRegions) ? relation.focusRegions.join(', ') : relation.focusRegions}
                    </p>
                </div>
            ))}
        </Card.Body>
    </Card>
);

export default RelationCard;