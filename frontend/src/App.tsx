import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Container, Typography, Box } from "@mui/material";
import { TodoInputForm } from "./components/TodoInputForm";
import { TodoList } from "./components/TodoList";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          TODO 앱
        </Typography>
        <TodoInputForm />
        <TodoList />
      </Container>
    </QueryClientProvider>
  );
}

export default App;
