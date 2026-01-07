import {
  Card,
  CardContent,
  CardActions,
  Typography,
  FormControl,
  Select,
  MenuItem,
  IconButton,
  Box,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { todoApi } from "../api/todos";
import type { Todo, TodoStatus } from "../types/todo";

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const queryClient = useQueryClient();

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: TodoStatus }) =>
      todoApi.updateTodo(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: todoApi.deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleStatusChange = (newStatus: TodoStatus) => {
    updateMutation.mutate({ id: todo.id, status: newStatus });
  };

  const handleDelete = () => {
    deleteMutation.mutate(todo.id);
  };

  const statusLabels: Record<TodoStatus, string> = {
    planned: "계획됨",
    in_progress: "진행 중",
    done: "완료",
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography variant="h6" sx={{ flex: 1 }}>
            {todo.title}
          </Typography>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <Select
              value={todo.status}
              onChange={(e) => handleStatusChange(e.target.value as TodoStatus)}
              disabled={updateMutation.isPending}
            >
              <MenuItem value="planned">{statusLabels.planned}</MenuItem>
              <MenuItem value="in_progress">{statusLabels.in_progress}</MenuItem>
              <MenuItem value="done">{statusLabels.done}</MenuItem>
            </Select>
          </FormControl>
          <IconButton
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            color="error"
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
}

