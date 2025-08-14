import { useEffect, useState } from "react";
import { Typography, Paper } from "@mui/material";
import api from "../api/axios";

export default function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get("/auth/protected")
      .then((res) => setMessage(res.data))
      .catch(() => setMessage("Not authorized"));
  }, []);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5">Home</Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        {message}
      </Typography>
    </Paper>
  );
}
