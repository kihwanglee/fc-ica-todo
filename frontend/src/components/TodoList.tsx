import { useQuery } from "@tanstack/react-query";
import { CircularProgress, Alert, Typography, Box } from "@mui/material";
import { todoApi } from "../api/todos";
import { TodoItem } from "./TodoItem";

export function TodoList() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["todos"],
    queryFn: todoApi.getTodos,
  });

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        데이터를 불러오는 중 오류가 발생했습니다
      </Alert>
    );
  }

  if (!data || data.todos.length === 0) {
    return (
      <Box sx={{ textAlign: "center", p: 4 }}>
        <Typography variant="body1" color="text.secondary">
          TODO가 없습니다
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      {data.todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </Box>
  );
}

