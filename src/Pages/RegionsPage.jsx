import { useEffect, useState } from "react";
import RegionsService from "../Services/RegionsService";
import RegionCard from "../Components/RegionCard";

const RegionsPage = () => {
    const [regions, setRegions] = useState([]);

    const fetchRegions = async () => {
        try {
            const response = await RegionsService.getRegions();
            const regionArray = Object.values(response.data);
            setRegions(regionArray);

        } catch (error) {
            console.error(error);

        }
    }

    useEffect(() => {
        fetchRegions();
    }, []);

    return <>
            <h1>Les régions</h1>
            <p className="resume-page">
                Explorez le vaste continent de **Runeterra** à travers ses différentes régions.
                <br />
                Si les Factions représentent l'identité politique et culturelle (Demacia, Noxus, etc.), les régions désignent les vastes territoires géographiques. Des jungles luxuriantes d'Ixtal aux mers agitées de Bilgewater, chaque région est un écosystème unique, un lieu de magie, de technologie et d'histoire. Cliquez sur une carte pour en apprendre davantage sur son rôle dans le *lore* de League of Legends.
            </p>
        
        <div className="row row-cols-1 row-cols-md-2 g-4">
            {regions.map((region) => (
                <RegionCard region={region} key={region.id} />
            ))}

        </div>


    </>;
}

export default RegionsPage;