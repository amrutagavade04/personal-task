import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Card,
  Button,
  Badge,
  Spinner,
  Alert,
} from "react-bootstrap";

import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  

  const [loading, setLoading] = useState(false);

  //  Alert State
  const [message, setMessage] = useState("");
  const [variant, setVariant] = useState("");

  const navigate = useNavigate();

  //  Username from localStorage
  const username = localStorage.getItem("username");

  //  Fetch Tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);

      let url = "/tasks?";

      // Category Filter
      if (category !== "All") {
        url += `category=${category}&`;
      }

      // Status Filter
      if (status !== "") {
        url += `status=${status}&`;
      }

      // Search
      if (search) {
        url += `search=${search}`;
      }

      const res = await API.get(url);

      setTasks(res.data);

    } catch (err) {
      setVariant("danger");
      setMessage("Failed to load tasks ");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [category, status, search]);

  //  Toggle Status
  const toggleStatus = async (id, completed) => {
    try {
      await API.put(`/tasks/${id}`, {
        completed: !completed,
      });

      setVariant("success");
      setMessage("Task updated successfully ");

      fetchTasks();

    } catch {
      setVariant("danger");
      setMessage("Failed to update task ");
    }
  };

  //  Delete Task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);

      setVariant("success");
      setMessage("Task deleted successfully ");

      fetchTasks();

    } catch {
      setVariant("danger");
      setMessage("Failed to delete task ");
    }
  };

  // 🚪 Logout
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // 📊 Summary Counts
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const pending = total - completed;

  // 🎨 Priority Colors
  const priorityColor = {
    Low: "success",
    Medium: "warning",
    High: "danger",
  };

  return (
    <Container className="mt-4">

      
      {message && (
        <Alert
          variant={variant}
          dismissible
          onClose={() => setMessage("")}
        >
          {message}
        </Alert>
      )}

      
      <Row className="mb-4 text-center">

        <Col md={4}>
          <Card className="p-3 bg-primary text-white shadow">
            <h6>Total Tasks</h6>
            <h3>{total}</h3>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="p-3 bg-success text-white shadow">
            <h6>Completed</h6>
            <h3>{completed}</h3>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="p-3 bg-warning text-dark shadow">
            <h6>Pending</h6>
            <h3>{pending}</h3>
          </Card>
        </Col>

      </Row>

      {/* 🔍 FILTERS + SEARCH */}
      <Card className="p-3 mb-4 shadow-sm">
        <Row className="g-3">

          {/* SEARCH */}
          <Col md={4}>
            <Form.Control
              placeholder="Search tasks..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </Col>

          {/* CATEGORY */}
          <Col md={4}>
            <Form.Select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >
              <option value="All">
                All Categories
              </option>

              <option value="Work">
                Work
              </option>

              <option value="Study">
                Study
              </option>

              <option value="Personal">
                Personal
              </option>
            </Form.Select>
          </Col>

          {/* STATUS */}
          <Col md={4}>
            <Form.Select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
            >
              <option value="">
                All Status
              </option>

              <option value="true">
                Completed
              </option>

              <option value="false">
                Pending
              </option>
            </Form.Select>
          </Col>

        </Row>
      </Card>

      {/* 📋 TASK LIST */}
      {loading ? (

        <div className="text-center">
          <Spinner animation="border" />
        </div>

      ) : tasks.length === 0 ? (

        <h5 className="text-center">
          No tasks found 😔
        </h5>

      ) : (

        tasks.map((task) => (
          <Card
            key={task._id}
            className="mb-3 shadow"
          >
            <Card.Header>
              {task.title}
            </Card.Header>

            <Card.Body>

              <Card.Text>
                {task.description}
              </Card.Text>

              {/* BADGES */}
              <Badge
                bg="secondary"
                className="me-2"
              >
                 {task.dueDate?.slice(0, 10)}
              </Badge>

              <Badge
                bg={priorityColor[task.priority]}
              >
                {task.priority}
              </Badge>

              <Badge
                bg="dark"
                className="ms-2"
              >
                {task.category}
              </Badge>

              {/* ACTION BUTTONS */}
              <div className="mt-3">

                <Button
                  size="sm"
                  onClick={() =>
                    toggleStatus(
                      task._id,
                      task.completed
                    )
                  }
                >
                  {task.completed
                    ? "Completed"
                    : "Mark Done"}
                </Button>

                <Button
                  size="sm"
                  variant="primary"
                  className="ms-2"
                  onClick={() =>
                    navigate(`/task/${task._id}`)
                  }
                >
                  View
                </Button>

                <Button
                  size="sm"
                  variant="warning"
                  className="ms-2"
                  onClick={() =>
                    navigate(`/edit/${task._id}`)
                  }
                >
                  Edit
                </Button>

                <Button
                  size="sm"
                  variant="danger"
                  className="ms-2"
                  onClick={() =>
                    deleteTask(task._id)
                  }
                >
                  Delete
                </Button>

              </div>
            </Card.Body>
          </Card>
        ))
      )}
    </Container>
  );
}