import { Checkbox, IconButton, Typography, Grid } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { styled } from "@mui/material/styles";
import dayjs from "dayjs";
import type { Task } from "../../types/taks";
import { useMemo } from "react";

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
}

export default function TaskItem({ task, onToggle, onEdit }: Readonly<Props>) {
  const now = dayjs();
  const due = task.dueDate ? dayjs(task.dueDate) : null;
  const { timeLeft, timeColor } = useMemo(() => {
    let timeLeft = "";
    let timeColor = "inherit";

    if (due) {
      const diffHours = due.diff(now, "hour");
      const diffDays = due.diff(now, "day");

      if (diffHours < 0) {
        timeLeft = `Overdue`;
        timeColor = "#f44336";
      } else if (diffHours <= 24) {
        timeLeft = `${diffHours}h left`;
        timeColor = "#ff9800";
      } else {
        timeLeft = `${diffDays}d left`;
        timeColor = "#4caf50";
      }
    }

    return { timeLeft, timeColor };
  }, [due, now]);

  return (
    <Container>
      <Left>
        <Checkbox checked={task.completed} onChange={() => onToggle(task.id)} />

        <Grid container alignItems={"center"} gap={1}>
          <StyledText completed={task.completed}>{task.title}</StyledText>
          <span>-</span>
          {task.list && (
            <InfoText sx={{ fontStyle: "italic", color: "#555" }}>{task.list}</InfoText>
          )}
        </Grid>
      </Left>

      <InfoRow>
        <>
          {due && <AccessTimeIcon sx={{ fontSize: 16, color: timeColor }} />}
          <InfoText sx={{ color: timeColor }}> {timeLeft}</InfoText>
        </>

        <EditButton className="edit-btn" onClick={() => onEdit(task)}>
          <EditIcon />
        </EditButton>
      </InfoRow>
    </Container>
  );
}

const Container = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(1.5),
  borderRadius: 12,
  backgroundColor: "#f5f5f5",
  transition: "0.2s",
  "&:hover": { backgroundColor: "#eaeaea" },
  "&:hover .edit-btn": { opacity: 1 },
}));

const Left = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: 8,
});

const StyledText = styled(Typography)<{ completed: boolean }>(({ completed }) => ({
  textDecoration: completed ? "line-through" : "none",
  opacity: completed ? 0.6 : 1,
  fontWeight: 500,
}));

const InfoRow = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: 4,
});

const InfoText = styled(Typography)({
  fontSize: 14,
});

const EditButton = styled(IconButton)(() => ({
  opacity: 0,
  transition: "0.2s",
}));
