import { useState } from "react";
import { Form, Button, Container, Card } from "react-bootstrap";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function CreateTask() {
  const [task, setTask] = useState({
    title: "", description: "", dueDate: "", priority: "Low", category: ""
  });

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/tasks", task);
    alert("Task created");
    navigate("/");
  };

  return (
    <Container
  fluid
  className="d-flex justify-content-center align-items-center "
  style={{ minHeight: "100vh" }}
>

  <Card
    className="p-4 shadow border border-3 rounded-4"
    style={{ width: "600px" }}
  >

    <h3 className="text-center mb-4">
      Create Task
    </h3>

    <Form onSubmit={submit}>

      <Form.Control
        className="mb-3 border border-2"
        placeholder="Title"
        onChange={(e) =>
          setTask({
            ...task,
            title: e.target.value,
          })
        }
      />

      <Form.Control
        className="mb-3 border border-2"
        placeholder="Description"
        onChange={(e) =>
          setTask({
            ...task,
            description: e.target.value,
          })
        }
      />

      <Form.Control
        type="date"
        className="mb-3 border border-2"
        onChange={(e) =>
          setTask({
            ...task,
            dueDate: e.target.value,
          })
        }
      />

      <Form.Select
        className="mb-3 border border-2"
        onChange={(e) =>
          setTask({
            ...task,
            priority: e.target.value,
          })
        }
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </Form.Select>

      <Form.Control
        className="mb-3 border border-2"
        placeholder="Category"
        onChange={(e) =>
          setTask({
            ...task,
            category: e.target.value,
          })
        }
      />

      <Button
        type="submit"
        className="w-100"
      >
        Create
      </Button>

    </Form>

  </Card>

</Container>
  );
}