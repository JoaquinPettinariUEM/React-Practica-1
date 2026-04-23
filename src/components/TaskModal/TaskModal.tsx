import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Stack,
  MenuItem,
} from "@mui/material";
import { useState } from "react";
import dayjs from "dayjs";
import type { Task } from "../../types/taks";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (task: Task) => void;
  initialData?: Task | null;
}

export default function TaskModal({
  open,
  onClose,
  onSubmit,
  initialData,
}: Readonly<Props>) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [dueDate, setDueDate] = useState<string | undefined>(
    initialData?.dueDate ?? undefined
  );
  const [list, setList] = useState(initialData?.list ?? "personal");

  const handleSubmit = () => {
    const newTask: Task = {
      id: initialData?.id || crypto.randomUUID(),
      title,
      description,
      completed: initialData?.completed ?? false,
      createdAt: initialData?.createdAt || dayjs().toISOString(),
      dueDate,
      list,
    };
    onSubmit(newTask);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>{initialData ? "Edit Task" : "New Task"}</DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            fullWidth
          />

          <TextField
            label="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            fullWidth
          />

          <TextField
            type="datetime-local"
            label="Due Date"
            value={dueDate ? dayjs(dueDate).format("YYYY-MM-DDTHH:mm") : ""}
            onChange={e => setDueDate(e.target.value)}
            fullWidth
          />

          <TextField
            select
            label="List"
            value={list}
            onChange={e => setList(e.target.value)}
            fullWidth
          >
            <MenuItem value="personal">Personal</MenuItem>
            <MenuItem value="work">Work</MenuItem>
            <MenuItem value="shopping">Shopping</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </TextField>

          <Button variant="contained" onClick={handleSubmit}>
            Save
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
