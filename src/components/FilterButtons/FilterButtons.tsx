import { Box, Card, Grid, IconButton, styled, Typography } from "@mui/material";
import InboxIcon from "@mui/icons-material/Inbox";
import CheckIcon from "@mui/icons-material/Check";
import TodayIcon from "@mui/icons-material/Today";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { useTaskContext } from "../../context/TaskContext";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import TimelapseIcon from "@mui/icons-material/Timelapse";
import type { FilterType } from "../../types/taks";

const filters = [
  {
    key: "all",
    label: "All",
    icon: <InboxIcon />,
    color: "#1976d2",
  },
  {
    key: "ongoing",
    label: "On going",
    icon: <TimelapseIcon />,
    color: "#DAA520",
  },
  {
    key: "today",
    label: "Today",
    icon: <TodayIcon />,
    color: "#2e7d32",
  },
  {
    key: "scheduled",
    label: "Scheduled",
    icon: <CalendarMonthIcon />,
    color: "#ed6c02",
  },
  {
    key: "completed",
    label: "Finished",
    icon: <CheckIcon />,
    color: "#9c27b0",
  },
];

export default function FilterButtons() {
  const { filter: currentFilter, setFilter, resetTasks } = useTaskContext();

  return (
    <Box display="flex" justifyContent={"space-between"}>
      <Grid container gap={2}>
        {filters.map(filter => (
          <FilterCard
            key={filter.key}
            onClick={() => setFilter(filter.key as FilterType)}
            $currentFilter={currentFilter}
            $filterKey={filter.key}
            $color={filter.color}
          >
            {filter.icon}
            <Typography variant="body1">{filter.label}</Typography>
          </FilterCard>
        ))}
      </Grid>
      <IconButton onClick={resetTasks} title="Reset">
        <RestartAltIcon />
      </IconButton>
    </Box>
  );
}

const FilterCard = styled(Card)(
  ({
    $currentFilter,
    $filterKey,
    $color,
  }: {
    $currentFilter: string;
    $filterKey: string;
    $color: string;
  }) => ({
    cursor: "pointer",
    padding: "16px",
    minWidth: "120px",
    backgroundColor: $currentFilter === $filterKey ? $color : "rgba(0,0,0,0.05)",
    color: $currentFilter === $filterKey ? "#fff" : "#000",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    transition: "0.2s",
    "&:hover": {
      opacity: "0.8",
    },
  })
);
