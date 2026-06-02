import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Form, Button, Container, Card } from "react-bootstrap";
import API from "../services/api";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "Low",
  });

  // Fetch task
  useEffect(() => {
    API.get(`/tasks/${id}`).then(res => setTask(res.data));
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    await API.put(`/tasks/${id}`, task);
    alert("Task updated ✅");
    navigate("/");
  };

  return (
    <Container className="mt-4">
      <Card className="p-4">
        <h3>Edit Task</h3>

        <Form onSubmit={submit}>
          <Form.Control
            className="mb-2"
            value={task.title}
            onChange={(e) => setTask({ ...task, title: e.target.value })}
          />

          <Form.Control
            className="mb-2"
            value={task.description}
            onChange={(e) => setTask({ ...task, description: e.target.value })}
          />

          <Form.Select
            className="mb-2"
            value={task.priority}
            onChange={(e) => setTask({ ...task, priority: e.target.value })}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </Form.Select>

          <Button type="submit">Update Task</Button>
        </Form>
      </Card>
    </Container>
  );
}