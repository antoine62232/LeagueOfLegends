import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import RelationsService from "../Services/RelationsService";
import RelationCard from "../Components/RelationCard";

const RelationsPage = () => {
    // On garde uniquement l'état pour les données, initialisé avec un tableau vide
    const [championRelations, setChampionRelations] = useState([]);

    useEffect(() => {
        const fetchRelations = async () => {
            try {
                const response = await RelationsService.getChampionRelations();
                setChampionRelations(response.data.championsRelations);
            } catch (error) {
                // On logue juste l'erreur dans la console, sans l'afficher à l'utilisateur
                console.error("Erreur lors du chargement des relations:", error);
            }
        };

        fetchRelations();
    }, []);

    return (
        <>
            <h1>
                Alliances et Rivalités entre Champions
            </h1>
            <Container>
                <p className="resume-page">
                    Cette section met en lumière les liens profonds, les conflits personnels et les affiliations qui définissent les relations complexes des héros de Runeterra.
                </p>

                <h2 className="mb-5 text-warning text-center">
                    Relations Personnelles Clés ({championRelations.length} Champions détaillés)
                </h2>
                <Container className="mb-5">
                <Row xs={1} md={2} lg={3} className="g-4">
                    {championRelations.map((data) => (
                        <Col key={data.championId}>
                            <RelationCard relationData={data} />
                        </Col>
                    ))}
                </Row>
                </Container>
            </Container>
        </>
    );
}

export default RelationsPage;