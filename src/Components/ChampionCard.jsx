import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';

const ChampionCard = ({ champion, version }) => {
  const navigate = useNavigate();

  return (
    <div
      className="col-3 d-flex justify-content-center"
      style={{ minWidth: 260, maxWidth: 300, marginBottom: '2rem', gap: '40' }}
    >
      <Card
        className="h-100 championCard"
        style={{
          width: '100%',
          minHeight: 400,
          maxHeight: 450,
          border: "1px rgba(248, 189, 81, 0.92) solid ",
          background: 'black',
          cursor: 'pointer'

        }}
        onClick={() => navigate(`/champions/${champion.id}`)}
      >
        <Card.Img
          variant="top"
          style={{
            width: '100%',
            height: 'auto',
            maxHeight: 230,
            objectFit: 'cover',
            background: '#222'
          }}
          src={`https://ddragon.leagueoflegends.com/cdn/${version || "15.21.1"}/img/champion/${champion.id}.png`}
        />
        <Card.Body style={{ padding: '1.1rem' }}>
          <Card.Title
            className="text-truncate"
            style={{ fontSize: '1.55rem', fontWeight: 700, marginBottom: 10, color: 'rgba(248, 189, 81, 0.92)', textAlign: 'center', fontFamily: "Cinzel" }}
          >
            {champion.name}
          </Card.Title>
          <Card.Text
            style={{
              minHeight: 35,
              fontSize: '1.18rem',
              textAlign: 'center',
              color: 'rgba(248, 189, 81, 0.92)',
              borderRadius: 5,
              padding: '0.25rem 0.5rem'
            }}
          >
            {champion.title}
          </Card.Text>
          <div
            className="d-flex flex-column align-items-center"
            style={{ marginTop: '1rem' }}
          >
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ChampionCard;
