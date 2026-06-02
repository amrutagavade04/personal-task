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

export default function Login() {

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [variant, setVariant] = useState("");

  const navigate = useNavigate();

  // ✅ Login Submit
  const submit = async (e) => {
    e.preventDefault();

    try {

      const res = await API.post(
        "/user/login",
        form
      );

      // ✅ Save Token
      localStorage.setItem(
        "token",
        res.data.token
      );

      // ✅ Save Username
      localStorage.setItem(
        "username",
        res.data.user.name
      );

      setVariant("success");
      setMessage("Login Successful ✅");

      // Redirect
      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (err) {

      setVariant("danger");
      setMessage("Invalid Email or Password ❌");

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

                <h2 className="fw-bold text-primary">
                  Task Manager
                </h2>

                <p className="text-muted">
                  Login to manage your tasks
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
                  variant="primary"
                  className="w-100 py-2 fw-bold"
                >
                  Login
                </Button>

              </Form>

              {/* REGISTER LINK */}
              <div className="text-center mt-4">

                <p className="mb-0">
                  Don’t have an account?{" "}

                  <Link
                    to="/register"
                    className="fw-bold text-decoration-none"
                  >
                    Register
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