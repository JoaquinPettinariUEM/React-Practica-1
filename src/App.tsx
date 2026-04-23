import { Container } from "@mui/material";
import "./App.css";
import FilterButtons from "./components/FilterButtons/FilterButtons";
import TasksList from "./components/TasksList/TasksList";

function App() {
  return (
    <Container maxWidth="lg">
      <FilterButtons />
      <TasksList />
    </Container>
  );
}

export default App;
