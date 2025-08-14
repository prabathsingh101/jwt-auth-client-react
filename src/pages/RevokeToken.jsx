import { useState } from "react";
import api from "../api/axios";

export default function RevokeToken() {
  const [refreshToken, setRefreshToken] = useState("");

  const handleRevoke = async () => {
    try {
      await api.post("/auth/revoke", refreshToken, {
        headers: { "Content-Type": "application/json" }
      });
      alert("Refresh token revoked");
    } catch {
      alert("Failed to revoke token");
    }
  };

  return (
    <div>
      <h2>Revoke Refresh Token</h2>
      <input
        value={refreshToken}
        onChange={(e) => setRefreshToken(e.target.value)}
        placeholder="Enter refresh token"
      />
      <button onClick={handleRevoke}>Revoke</button>
    </div>
  );
}
