import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logoNavBar.png'
import { useState } from 'react';

const NavBar = () => {
    const navigate = useNavigate();

    // Fermé par défaut sur mobile
    const [expanded, setExpanded] = useState(false);

    // Naviguer et fermer le menu
    const handleNavClick = (path) => {
        navigate(path); // Changement de page
        setExpanded(false); // Ferme le menu après un clic
    }

    return <>
    <Navbar
        expanded={expanded} // On lie l'état expanded au composant Navbar
        expand="lg" 
        className="bg-black py-3" // AJOUT DE py-3 (Padding vertical) pour donner de l'épaisseur sans bloquer la hauteur
        variant="dark" 
        style={{ fontSize:"1.2rem", zIndex: 1000 }} 
        sticky="top"
    >
      <Container fluid>
        {/* Navbar.Brand sert de conteneur au logo */}
        <Navbar.Brand className='cursor' onClick={() => handleNavClick('/')}>
            <img src={logo} alt='Logo League Of Legends'
            style={{ width: 120, maxHeight: 50, marginRight: "1rem" }}/>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" onClick={() => setExpanded(!expanded)} />
        
        <Navbar.Collapse id="basic-navbar-nav">
          {/* text-center assure que les liens sont centrés aussi sur mobile quand le menu s'ouvre */}
          <Nav className="mx-auto gap-4 text-center" style={{fontFamily:"Zen Dots"}} >

        
            <Nav.Link onClick={() => handleNavClick('/')}>Accueil</Nav.Link>
            <Nav.Link onClick={() => handleNavClick('/lore')}>Lore</Nav.Link>
            <Nav.Link onClick={() => handleNavClick('/champions')}>Champions</Nav.Link>
            <Nav.Link onClick={() => handleNavClick('/relations')}>Alliances et Rivalités</Nav.Link>
            <Nav.Link onClick={() => handleNavClick('/regions')}>Régions</Nav.Link>
            <Nav.Link onClick={() => handleNavClick('/quiz')}>Quiz</Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>;
}
 
export default NavBar;