import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Stack,
} from "@mui/material";

const loadTasks = () => {
  try {
    return JSON.parse(localStorage.getItem("tasks")) ?? [];
  } catch {
    return [];
  }
}

function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [text, setText] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    const title = text.trim();
    if (!title) return;
    setTasks(prev => [...prev, { id: crypto.randomUUID(), title }]);
    setText("");
  }

  function removeTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Tasks list
      </Typography>

      <Stack direction="row" spacing={2}>
        <TextField
          label="New task..."
          size="small"
          fullWidth
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <Button variant="contained" onClick={addTask}>
          Add
        </Button>
      </Stack>

      <List>
        {tasks.map(task => (
          <ListItem
            key={task.id}
            sx={{ pr: 14 }}
            secondaryAction={
              <Button color="error" onClick={() => removeTask(task.id)}>
                Delete
              </Button>
            }
          >
            <ListItemText
              primary={task.title}
              sx={{ overflowWrap: "anywhere" }}
            />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}

export default App;