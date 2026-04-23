import { Button, Grid, Typography } from "@mui/material";
import { useTaskContext } from "../../context/TaskContext";
import TaskModal from "../TaskModal/TaskModal";
import TaskItem from "../TaskItem/TaskItem";
import { useState } from "react";
import type { Task } from "../../types/taks";
import AddIcon from "@mui/icons-material/Add";

function TasksList() {
  const { filteredTasks, toggleTask, addTask, editTask } = useTaskContext();
  const [open, setOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setOpen(true);
  };

  const handleCreate = () => {
    setEditingTask(null);
    setOpen(true);
  };

  const handleSubmit = (task: Task) => {
    if (editingTask) {
      editTask(task);
    } else {
      addTask(task);
    }
  };

  return (
    <Grid container flexDirection={"column"} gap={2} mt={2}>
      <Grid container justifyContent={"space-between"} alignItems={"center"}>
        <Typography fontWeight={"bold"} variant="h6">
          My tasks:
        </Typography>
        <Button onClick={handleCreate} startIcon={<AddIcon />} variant="contained">
          Add Task
        </Button>
      </Grid>
      <Grid container gap={1} flexDirection={"column"}>
        {filteredTasks?.map(task => (
          <TaskItem key={task.id} task={task} onToggle={toggleTask} onEdit={handleEdit} />
        ))}
      </Grid>
      {open && (
        <TaskModal
          open={open}
          onClose={() => setOpen(false)}
          onSubmit={handleSubmit}
          initialData={editingTask}
        />
      )}
    </Grid>
  );
}

export default TasksList;
