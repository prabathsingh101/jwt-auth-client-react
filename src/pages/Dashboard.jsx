import { useEffect, useState } from "react";
import { Container, Typography, Paper } from "@mui/material";
import api from "../api/axios";

export default function Dashboard() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/auth/protected")
      .then((res) => setMessage(res.data))
      .catch(() => setMessage("Not authorized"));
  }, []);

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>Dashboard</Typography>
        <Typography>{message}</Typography>
      </Paper>
    </Container>
  );
}
