import { useEffect, useState } from "react";
import ChampionsService from "../Services/ChampionsService";
import { Container } from "react-bootstrap";
import ChampionCard from "../Components/ChampionCard";

const ChampionPage = () => {
    const [champions, setChampions] = useState([]);
    const [version, setVersion] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20;

    const fetchChampions = async () => {
        try {
            const v = await ChampionsService.getLatestVersion();
            setVersion(v);
            const response = await ChampionsService.getChampions();

            setChampions(Object.values(response.data.data));

        } catch (error) {
            console.error(error);

        }
    }
    useEffect(() => {
        fetchChampions();
    }, [])

    // calcul de l'index du dernier champion sur la page actuelle
    const indexOfLastChampion = currentPage * itemsPerPage;
    // Calcul de l'index du premier champion sur la page actuelle
    const indexOfFirstChampion = indexOfLastChampion - itemsPerPage;
    // Récupération des champions pour la page actuelle
    const currentChampions = champions.slice(indexOfFirstChampion, indexOfLastChampion);

    // Fonction pour changer de page
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    // Calcul du nombre total de pages
    const totalPages = Math.ceil(champions.length / itemsPerPage);

    return <>
        <div>
            <h1>Les Champions</h1>
            <div className="resume-page">
                Découvrez la liste complète des champions de League of Legends, chacun avec son histoire, ses compétences uniques et son rôle sur le champ de bataille.
                <br />
                Chaque personnage, qu'il soit un valeureux héros, un seigneur de guerre impitoyable, ou une entité magique, est listé ici avec une vue de sa *splash art* officielle et de ses détails. Utilisez la pagination pour naviguer à travers la liste complète et découvrir les origines et les capacités de vos personnages favoris, quel que soit leur rôle sur la Faille de l'invocateur.
            </div>

            <div style={{ marginTop: 60 }}>
            <Container>
                <div className="row w-100"
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        flexWrap: 'wrap',
                        gap: '1rem'

                    }}
                >
                    {currentChampions.map((champion) => {
                        return <ChampionCard champion={champion} version={version} key={champion.id} />
                    })}
                </div>

                {/* Pagination */}

                <div className="d-flex justify-content-center mt-5 mb-5">
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            onClick={() => paginate(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="btn btn-outline-light"
                            style={{ color: '#F8BD51', borderColor: '#F8BD51', backgroundColor:'black' }}
                        >
                            Précédent
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => (
                            <button
                                key={i + 1}
                                onClick={() => paginate(i + 1)}
                                className={`btn ${currentPage === i + 1 ? 'btn-light' : 'btn-outline-light'}`}
                                style={currentPage === i + 1 ? { backgroundColor: '#F8BD51', borderColor: '#F8BD51', color: 'black' } : { color: '#F8BD51', borderColor: '#F8BD51', backgroundColor: 'black' }}
                            >
                                {i + 1}
                            </button>
                        ))}

                        <button
                            onClick={() => paginate(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="btn btn-outline-light"
                            style={{ color: '#F8BD51', borderColor: '#F8BD51', backgroundColor: 'black' }}
                        >
                            Suivant
                        </button>
                    </div>
                </div>
            </Container>
            </div>
        </div>
    </>;

}

export default ChampionPage;