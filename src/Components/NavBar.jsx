import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logoNavBar.png'

const NavBar = () => {
    const navigate = useNavigate();

    return <>
    <Navbar expand="lg" className="bg-black" variant="dark" style={{height:"80px", fontSize:"1.2rem", zIndex: 1000}} sticky="top">
      <Container fluid>
        <Navbar.Brand className='cursor' onClick={() => { navigate('/') }} ></Navbar.Brand>
        <img src={logo} alt='Logo League Og Legends'
        style={{ width: 120, maxHeight: 50, marginRight: "3rem" }}/>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto gap-5" style={{fontFamily:"Zen Dots"}} >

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