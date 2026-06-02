import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Card, Badge } from "react-bootstrap";
import API from "../services/api";

export default function ViewTask() {
  const { id } = useParams();
  const [task, setTask] = useState(null);

  useEffect(() => {
    API.get(`/tasks/${id}`).then(res => setTask(res.data));
  }, [id]);

  if (!task) return <h3 className="text-center mt-4">Loading...</h3>;

  return (
    <Container className="mt-4">
      <Card className="p-4 shadow">
        <h3>{task.title}</h3>

        <p><strong>Description:</strong> {task.description}</p>

        <p>
          <strong>Due Date:</strong>{" "}
          {task.dueDate?.slice(0, 10)}
        </p>

        <p>
          <strong>Priority:</strong>{" "}
          <Badge bg="info">{task.priority}</Badge>
        </p>

        <p>
          <strong>Status:</strong>{" "}
          {task.completed ? "Completed ✅" : "Pending"}
        </p>

        <p>
          <strong>Category:</strong> {task.category}
        </p>
      </Card>
    </Container>
  );
}