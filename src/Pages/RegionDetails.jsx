import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import RegionsService from "../Services/RegionsService";
import { Container, Row, Col, Card } from "react-bootstrap";

// Pour afficher un champion dans la liste de la région
const SimpleChampionItem = ({ championId, navigate }) => {
  // Pour rendre le nom plus lisible
  const displayName = championId.replace(/([A-Z])/g, ' $1').trim();

  return (
    <Card
      onClick={() => navigate(`/champions/${championId}`)}
      className="h-100 shadow-sm text-center region-champion-card"
      style={{
        
      }}
    >
      <Card.Body className="p-2">
        <Card.Text className="text-truncate fw-bold mb-0">
          {displayName}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

const RegionDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [region, setRegion] = useState(null);

  const fetchRegionDetail = async () => {
    try {
      // Pour trouver la région par ID
      const response = await RegionsService.getRegionById(id);
      setRegion(response);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRegionDetail();
  }, [id]);
  if (!region) {
    return <Container className="text-center mt-5">Chargement de la région...</Container>;
  }

  return (
    <>
      <h1>{region.nom}</h1>
      <Container
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center"
        }}>
        <p style={{ marginTop: 50 }}>{region.description}</p>
        <img
          src={region.icon}
          alt={`Icone de ${region.nom}`}
          className="region-icon"
        />
        <div className="region-details-image-wrapper">
          <img
            src={`/regions/${region.image}`}
            alt={region.nom}
            className="region-image"
          />
        </div>
      </Container>

      <Container className="mt-5 mb-5" style={{ maxWidth: '1000px' }}>
        {/* Titre centré */}
        <h2 className="text-center mb-5">Champions</h2>

        <p className="resume-page">Ces individus sont les visages, les héros, ou parfois les fléaux de cette région. Leurs pouvoirs, leurs motivations et leurs histoires sont directement façonnés par le climat, la culture ou les idéaux de leur terre natale.
          <br />
          <br />
          Cliquez sur le héros de votre choix pour découvrir son histoire, ses compétences et son rôle dans l'univers de League of Legends.
        </p>
        
        <Row
          xs={2} // 2 champions par ligne sur les petits écrans
          md={3} // 3 champions par ligne sur les écrans moyens
          lg={5} // 5 champions par ligne sur les grands écrans
          className="g-3 justify-content-center"
        >
          {region.championIds.map(champId => (
            <Col key={champId} className="d-flex">
              <SimpleChampionItem championId={champId} navigate={navigate} />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
};

export default RegionDetails;