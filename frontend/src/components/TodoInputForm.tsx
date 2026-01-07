import { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { todoApi } from "../api/todos";

export function TodoInputForm() {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: todoApi.createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      setTitle("");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      createMutation.mutate({ title: title.trim() });
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3, display: "flex", gap: 2 }}>
      <TextField
        fullWidth
        label="TODO 제목"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={createMutation.isPending}
        placeholder="할 일을 입력하세요"
      />
      <Button
        type="submit"
        variant="contained"
        disabled={!title.trim() || createMutation.isPending}
      >
        추가
      </Button>
    </Box>
  );
}

