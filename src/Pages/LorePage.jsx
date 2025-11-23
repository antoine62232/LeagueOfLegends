import { useEffect, useState } from "react";
import LoreService from "../Services/LoreService";
import { Container, Row, Col } from "react-bootstrap";
import LoreCard from "../Components/LoreCard";
import EventCard from "../Components/EventCard";
import LoreRegionCard from "../Components/LoreRegionCard";
import LoreChampionCard from "../Components/LoreChampionCard";

const LorePage = () => {
    // État pour stocker les données du lore
    const [lore, setLore] = useState({ factions: [], events: [], regions: [], characters: [] });
    // Fonction pour charger les données du lore
    const fetchLore = async () => {
        try {
            const response = await LoreService.getLores();
            setLore(response.data);
            console.log(response.data);
        } catch (error) {
            console.error("Erreur lors du chargement du Lore :", error);
        }
    }

    useEffect(() => {
        fetchLore();
    }, []);

    return <>
        <h1>L'Histoire</h1>

        <p className="resume-page">Voici un aperçu du monde extraordinaire de League Of Legends à explorer</p>

        {/* Factions */}
        <Container>
            <h2 className="text-center mb-3 mt-5">Factions</h2>
            
            <div className="lore-text">Dans l'univers de League of Legends, le monde de Runeterra est divisé en plusieurs régions ou "nations" distinctes, appelées Factions. Ces factions sont au cœur de l'histoire du jeu et définissent l'origine, les motivations, et souvent l'apparence des différents champions.</div>

            <Row className="g-5 justify-content-center">

                {(lore.factions).map(faction => (
                    <Col key={faction.id} xs={12} md={6} lg={4} className="d-flex justify-content-center">
                        <LoreCard faction={faction} />
                    </Col>
                ))}

            </Row>
        </Container>

        {/* Evènements */}
        <Container style={{ marginTop: 40 }}>
            <h2 className="text-center mb-3">Evènements</h2>

            <div className="lore-text">Le monde de Runeterra n'est pas statique ; il est en constante évolution, façonné par des moments de crise, de découverte et de destruction. Les événements majeurs sont les points de basculement qui ont défini l'histoire des Factions et des champions.</div>

            <Row className="g-5 justify-content-center">

                {(lore.events).map(event => (
                    <Col key={event.id} xs={12} md={6} lg={4} className="d-flex justify-content-center">
                        <EventCard event={event} />
                    </Col>
                ))}
            </Row>
        </Container>

        {/* Régions */}
        <Container style={{ marginTop: 40 }}>
            <h2 className="text-center mb-3">Régions</h2>
            <div className="lore-text">Si les Factions représentent l'identité politique et culturelle, les **Régions** constituent les vastes paysages et environnements géographiques de Runeterra. Des toundras glaciales du Freljord aux jungles luxuriantes d'Ixtal, chaque région est un écosystème unique, souvent le berceau d'une magie ou d'une technologie particulière.</div>
            
            <Row className="g-5 justify-content-center">
                {(lore.regions).map(region => (
                    <Col key={region.id} xs={12} md={6} lg={4} className="d-flex justify-content-center">
                        <LoreRegionCard region={region} />
                    </Col>
                ))}
            </Row>
        </Container>

        {/* Champions */}
        <Container style={{ marginTop: 40, marginBottom: 80 }}>
            <h2 className="text-center mb-3">Personnages Clés</h2>
            <div className="lore-text"> Les Champions sont les héros, les vilains, les monstres et les légendes qui animent le monde de Runeterra. Que ce soit par leur bravoure, leur intellect, leur ambition ou leur connexion à des forces ancestrales, chacun d'eux joue un rôle crucial dans les conflits majeurs du monde. Leurs histoires individuelles s'entremêlent, créant un réseau complexe de relations et de rivalités qui définit le lore.</div>
            
            <Row className="g-5 justify-content-center">
                {(lore.characters).map(champion => (
                    <Col key={champion.id} xs={12} md={6} lg={4} className="d-flex justify-content-center">
                        <LoreChampionCard champion={champion} />
                    </Col>
                ))}
            </Row>
        </Container>

    </>;
}

export default LorePage;