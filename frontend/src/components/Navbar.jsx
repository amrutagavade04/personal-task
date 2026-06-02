import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function NavbarComp() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand>Task Manager</Navbar.Brand>

        <Nav className="ms-auto">
          <Nav.Link onClick={() => navigate("/")}>Home</Nav.Link>
          <Nav.Link onClick={() => navigate("/create")}>Create Task</Nav.Link>

          {!token ? (
            <>
              <Nav.Link onClick={() => navigate("/login")}>Login</Nav.Link>
              <Nav.Link onClick={() => navigate("/register")}>Register</Nav.Link>
            </>
          ) : (
            <Button variant="danger" onClick={logout}>
              Logout
            </Button>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
}