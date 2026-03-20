import { Container, Navbar, Nav } from "react-bootstrap"

function MenuVertical(){
    return(
    
        <Container fluid className="p-0"> 
            <Navbar 
                bg="danger" 
                className="flex-column vh-100 p-2" 
                style={{ width: '100px', position: 'fixed' }} 
            >
                <Navbar.Brand className="ms-2 fw-bold">
                    Menu
                </Navbar.Brand>
                
                {}
                <Nav className="flex-column w-100 mt-3">
                    <Nav.Link href="#inicio" className="text-white">Inicio</Nav.Link>
                    <Nav.Link href="#inicioRB" className="text-white">InicioRB</Nav.Link>
                    <Nav.Link href="#card" className="text-white">Card</Nav.Link>
                    <Nav.Link href="#cardRB" className="text-white">CardRB</Nav.Link>
                </Nav>
            </Navbar>
        </Container>
    )
}

export default MenuVertical