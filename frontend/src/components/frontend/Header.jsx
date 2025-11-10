import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <>
        <div className='container py-3'>
            <Navbar expand="lg" className="bg-body-white">
                <Container>
                    <Link to="/" className='text-decoration-none'><Navbar.Brand className='logo'><span>MK</span> Technologies</Navbar.Brand></Link>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Link to="/" className='nav-link'>Home</Link>
                        <Link to="/about" className='nav-link'>About Us</Link>
                        <Link to="/" className='nav-link'>Services</Link>
                        <Link to="/" className='nav-link'>Projects</Link>
                        <Link to="/" className='nav-link'>Blogs</Link>
                        <Link to="/" className='nav-link'>Contact Us</Link>
                        
                    </Nav>
                    </Navbar.Collapse>
                </Container>
                </Navbar>
        </div>
    </>
  )
}

export default Header