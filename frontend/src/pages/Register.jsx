import { useState } from "react";
import {
  Form,
  Button,
  Container,
  Card,
  Row,
  Col,
  Alert,
} from "react-bootstrap";

import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [variant, setVariant] = useState("");

  const navigate = useNavigate();

  // ✅ Register Submit
  const submit = async (e) => {
    e.preventDefault();

    try {

      await API.post(
        "/user/register",
        form
      );

      setVariant("success");
      setMessage("Registered Successfully ");

      // Redirect after 1 sec
      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (err) {

      setVariant("danger");
      setMessage("email alraedy exits");


    }
  };

  return (
    <div
      style={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >

      <Container>

        <Row className="justify-content-center">

          <Col md={5}>

            <Card className="p-4 shadow-lg border-0 rounded-4">

              {/* TITLE */}
              <div className="text-center mb-4">

                <h2 className="fw-bold text-success">
                  Create Account
                </h2>

                <p className="text-muted">
                  Register to start managing tasks
                </p>

              </div>

              {/* ALERT */}
              {message && (
                <Alert variant={variant}>
                  {message}
                </Alert>
              )}

              {/* FORM */}
              <Form onSubmit={submit}>

                {/* NAME */}
                <Form.Group className="mb-3">

                  <Form.Label>
                    Full Name
                  </Form.Label>

                  <Form.Control
                    type="text"
                    placeholder="Enter name"
                    size="lg"
                    required
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                  />

                </Form.Group>

                {/* EMAIL */}
                <Form.Group className="mb-3">

                  <Form.Label>
                    Email Address
                  </Form.Label>

                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    size="lg"
                    required
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value,
                      })
                    }
                  />

                </Form.Group>

                {/* PASSWORD */}
                <Form.Group className="mb-4">

                  <Form.Label>
                    Password
                  </Form.Label>

                  <Form.Control
                    type="password"
                    placeholder="Enter password"
                    size="lg"
                    required
                    onChange={(e) =>
                      setForm({
                        ...form,
                        password: e.target.value,
                      })
                    }
                  />

                </Form.Group>

                {/* BUTTON */}
                <Button
                  type="submit"
                  variant="success"
                  className="w-100 py-2 fw-bold"
                >
                  Register
                </Button>

              </Form>

              {/* LOGIN LINK */}
              <div className="text-center mt-4">

                <p className="mb-0">
                  Already have an account?{" "}

                  <Link
                    to="/login"
                    className="fw-bold text-decoration-none"
                  >
                    Login
                  </Link>

                </p>

              </div>

            </Card>

          </Col>

        </Row>

      </Container>
    </div>
  );
}