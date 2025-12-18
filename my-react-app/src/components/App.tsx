import React from "react";
import { useLogin } from "../hooks/useLogin";

export default function App() {
  const { 
    formData, 
    loading, 
    error, 
    successData, 
    handleChange, 
    handleSubmit, 
    resetForm 
  } = useLogin();

  return (
    <div className="app-container">
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username:</label>
          <input
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="password">Password:</label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        {error && <p className="error">{error}</p>}
        {successData && (
          <div className="success">
            <p>Login Successful!</p>
            <p>Welcome, {successData.firstName} {successData.lastName}</p>
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <button type="button" onClick={resetForm}>
          Reset
        </button>
      </form>
    </div>
  );
}