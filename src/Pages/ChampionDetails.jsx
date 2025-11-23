import { useEffect, useState } from "react";
import ChampionsService from "../Services/ChampionsService";
import { useParams, Link } from "react-router-dom";
import { Container, OverlayTrigger, Tooltip, Alert, Button, Spinner, Modal } from "react-bootstrap";
import "../App.css";
// Composant pour afficher les détails d'un champion
const ChampionDetails = () => {
    const { id } = useParams();
    const [version, setVersion] = useState("15.21.1");
    const [championDetails, setChampionDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedSkin, setSelectedSkin] = useState(null);
    const [championsList, setChampionsList] = useState([]);
    // Pour naviguer entre les champions
    const fetchChampionDetails = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await ChampionsService.getChampionDetails(id);
            const data = response.data.data;

            // Tentative de récupération directe
            let details = data[id];

            // Si non trouvé, recherche insensible à la casse et aux caractères spéciaux
            if (!details) {
                const normalize = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, '');
                const foundKey = Object.keys(data).find(key => normalize(key) === normalize(id));
                if (foundKey) {
                    details = data[foundKey];
                }
            }

            if (details) {
                setChampionDetails(details);
                setVersion(response.data.version);
            } else {
                setError(`Le champion "${id}" est introuvable.`);
            }

        } catch (err) {
            console.error(err);
            setError("Une erreur est survenue lors du chargement du champion.");
        } finally {
            setLoading(false);
        }
    }

    // Liste des champions pour la navigation
    const fetchChampionsList = async () => {
        try {
            const response = await ChampionsService.getChampions();
            // Pour chaque champion, récupérer son id ou key
            const list = Object.values(response.data.data).map(champion => champion.id || champion.key || '');
            setChampionsList(list);
        } catch (err) {
            console.error('Error fetching champions list for navigation', err);
        }
    }

    useEffect(() => {
        fetchChampionDetails();
    }, [id]);

    useEffect(() => {
        fetchChampionsList();
    }, []);
        // --- 2. GESTION DU CHARGEMENT (ESSENTIEL POUR ÉVITER LE CRASH) ---
    if (loading) {
        return (
            <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
                <Spinner animation="border" role="status" variant="warning">
                    <span className="visually-hidden">Chargement...</span>
                </Spinner>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="mt-5 text-center">
                <Alert variant="danger">
                    <Alert.Heading>Oups !</Alert.Heading>
                    <p>{error}</p>
                </Alert>
                <Link to="/champions">
                    <Button variant="outline-primary">Retour à la liste des champions</Button>
                </Link>
            </Container>
        );
    }
    // Si les détails du champion sont null après le chargement, on arrête là pour éviter le crash
    if (!championDetails) return null;

    return (
        <>
            <h1>{championDetails.name}</h1>
            <h2 className="fst-italic text-center">{championDetails.title}</h2>

            {/* Prev / Next navigation */}
            {championsList.length > 0 && championDetails && (
                (() => {
                    const normalize = (s) => (s || '').toString().toLowerCase().replace(/[^a-z0-9]/g, '');
                    const idx = championsList.findIndex(ch => normalize(ch) === normalize(championDetails.id));
                    if (idx === -1) return null;
                    const prev = championsList[(idx - 1 + championsList.length) % championsList.length];
                    const next = championsList[(idx + 1) % championsList.length];
                    return (
                        <div className="d-flex justify-content-center gap-2 mb-3">
                            <Link to={`/champions/${prev}`} className="btn btn-outline-dark" style={{ color: '#F8BD51', borderColor: '#F8BD51' }}>Précédent</Link>
                            <Link to={`/champions/${next}`} className="btn btn-outline-dark" style={{ color: '#F8BD51', borderColor: '#F8BD51' }}>Suivant</Link>
                        </div>
                    );
                })()
            )}

            <Container fluid className="d-flex flex-column align-items-center">

                {/* Conteneur principal */}
                <Container className="d-flex flex-column flex-md-row justify-content-center align-items-start gap-4"
                    style={{ marginTop: 60 }}>

                    <Container className="d-flex flex-column align-items-center gap-3 col-6">
                        <h2 className="text-decoration-underline">Lore</h2>
                        <p style={{ textAlign: "justify", paddingRight: "15px" }}>{championDetails.lore}</p>
                    </Container>


                    <Container className="d-flex flex-column justify-content-center mt-4">
                        <div>
                            <img
                                src={`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${championDetails.id}_0.jpg`}
                                alt={championDetails.name}
                                style={{ width: "100%", maxWidth: "600px", borderRadius: "8px" }}
                            />
                        </div>
                    </Container>
                </Container>
                <div>
                    <h2 className="mt-5 mb-5">Compétences des champions</h2>
                </div>
                <div>
                    <div style={{ display: "flex", flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: "30px" }}>
                        {/* Passive */}
                        {championDetails.passive && (
                            <OverlayTrigger
                                placement="bottom"
                                overlay={
                                    <Tooltip id="tooltip-passive">
                                        {championDetails.passive.description}
                                    </Tooltip>
                                }
                            >
                                <img
                                    src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/passive/${championDetails.passive.image.full}`}
                                    alt={championDetails.passive.name}
                                    style={{ width: "80px", height: "80px", cursor: "pointer" }}
                                    tabIndex={0}
                                />
                            </OverlayTrigger>
                        )}


                        {/* Spells */}
                        {championDetails.spells && championDetails.spells.map((spell) => (
                            <OverlayTrigger
                                key={spell.id}
                                placement="bottom"
                                overlay={
                                    <Tooltip id={`tooltip-${spell.id}`}>
                                        {spell.description}
                                    </Tooltip>
                                }
                            >
                                <img
                                    src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/spell/${spell.image.full}`}
                                    alt={spell.name}
                                    style={{ width: "80px", height: "80px", cursor: "pointer" }}
                                />
                            </OverlayTrigger>
                        ))}
                    </div>

                </div>

                <h2 className="mt-5 mb-5">Skins</h2>

                <Container className="d-flex flex-wrap gap-3">
                    {championDetails.skins && championDetails.skins.map((skin) => (
                        <div key={skin.id}>
                            <img
                                src={`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${championDetails.id}_${skin.num}.jpg`}
                                alt={skin.name}
                                className="skin-image"
                                style={{ width: "300px", borderRadius: "8px" }}
                                onClick={() => setSelectedSkin(skin)}
                            />
                            <p className="text-center">{skin.name}</p>
                        </div>
                    ))}
                </Container>

                {/* Modal pour afficher le skin en grand */}
                <Modal show={!!selectedSkin} onHide={() => setSelectedSkin(null)} size="xl" centered>
                    <Modal.Body className="p-0">
                        {selectedSkin && (
                            <img
                                src={`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${championDetails.id}_${selectedSkin.num}.jpg`}
                                alt={selectedSkin.name}
                                style={{ width: "100%", height: "auto", display: "block" }}
                            />
                        )}
                    </Modal.Body>
                </Modal>

            </Container>
        </>
    );
}

export default ChampionDetails;