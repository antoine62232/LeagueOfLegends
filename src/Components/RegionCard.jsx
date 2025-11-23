import { Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const RegionCard = ({ region }) => {
  const navigate = useNavigate();
const imagePath = "regions/" + region.image;


  return (
    <div className="d-flex">
      <Card onClick={() => navigate('/regions/' + region.id)} style={{ cursor: 'pointer' }}>
        <Card.Img
          variant="top"
          src={imagePath}
          alt={region.name}
          className="region-image"
        />
        <Card.Body>
          <Card.Title className="$font-family-Cinzel">{region.nom}</Card.Title>
          <Card.Text style={{ height: "80px", overflowY: "auto" }}>
            {region.description}
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
};

export default RegionCard;
