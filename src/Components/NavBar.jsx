import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logoNavBar.png'

const NavBar = () => {
    const navigate = useNavigate();

    return <>
    <Navbar 
        expand="lg" 
        className="bg-black py-3" // AJOUT DE py-3 (Padding vertical) pour donner de l'épaisseur sans bloquer la hauteur
        variant="dark" 
        // SUPPRESSION DE height:"80px" pour laisser le menu grandir sur mobile
        style={{ fontSize:"1.2rem", zIndex: 1000 }} 
        sticky="top"
    >
      <Container fluid className='test'>
        {/* Navbar.Brand sert de conteneur au logo */}
        <Navbar.Brand className='cursor' onClick={() => { navigate('/') }}>
            <img src={logo} alt='Logo League Of Legends'
            style={{ width: 120, maxHeight: 50, marginRight: "1rem" }}/> {/* Réduction marge droite pour mobile */}
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          {/* text-center assure que les liens sont centrés aussi sur mobile quand le menu s'ouvre */}
          <Nav className="mx-auto gap-4 text-center" style={{fontFamily:"Zen Dots"}} >

            <Nav.Link onClick={() => { navigate('/') }}>Accueil</Nav.Link>
            <Nav.Link onClick={() => { navigate('/lore') }}>Lore</Nav.Link>
            <Nav.Link onClick={() => { navigate('/champions') }}>Champions</Nav.Link>
            <Nav.Link onClick={() => { navigate('/relations') }}>Alliances et Rivalités</Nav.Link>
            <Nav.Link onClick={() => { navigate('/regions') }}>Régions</Nav.Link>
            <Nav.Link onClick={() => { navigate('/quiz') }}>Quiz</Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>;
}
 
export default NavBar;