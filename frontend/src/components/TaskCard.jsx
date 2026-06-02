import { Card, Button, Badge } from "react-bootstrap";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function TaskCard({ task }) {
    const navigate = useNavigate();

    const toggleStatus = async () => {
        await API.put(`/tasks/${task._id}`, { completed: !task.completed });
        window.location.reload();
    };

    const deleteTask = async () => {
        await API.delete(`/tasks/${task._id}`);
        window.location.reload();
    };

    const goToEdit = () => {
        navigate(`/edit/${task._id}`);
    };

    return (
        <Card className="mb-3 shadow">
            <Card.Header>{task.title}</Card.Header>

            <Card.Body>
                <Card.Text>{task.description}</Card.Text>

                <Badge bg="info" className="me-2">
                    {task.priority}
                </Badge>

                <br /><br />

                <Button size="sm" onClick={toggleStatus}>
                    {task.completed ? "Completed" : "Mark Done"}
                </Button>



                <Button
                    size="sm"
                    variant="primary"
                    className="ms-2"
                    onClick={() => navigate(`/task/${task._id}`)}
                >
                    View
                </Button>
                <Button
                    size="sm"
                    variant="warning"
                    className="ms-2"
                    onClick={goToEdit}
                >
                    Edit
                </Button>

                <Button
                    size="sm"
                    variant="danger"
                    className="ms-2"
                    onClick={deleteTask}
                >
                    Delete
                </Button>
            </Card.Body>
        </Card>
    );
}