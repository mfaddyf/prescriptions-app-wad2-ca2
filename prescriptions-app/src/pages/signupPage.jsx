import { useContext, useState } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { Alert, Button, Container, Stack, TextField, Typography } from "@mui/material";

const SignUpPage = () => {
  const context = useContext(AuthContext);
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [passwordAgain, setPasswordAgain] = useState("");
  const [registered, setRegistered] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleRegister = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    if (password !== passwordAgain) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      // The API checks the password rules and that the user name is free
      const result = await context.register(userName, password);
      if (result.success) {
        setRegistered(true);
      } else {
        setErrorMessage(result.msg);
      }
    } catch {
      setErrorMessage("Could not reach the server. Is the API running?");
    }
  };

  if (registered) {
    return <Navigate to="/login" />;
  }

  return (
    <Container component="main" maxWidth="xs">
      <Stack component="form" spacing={2} onSubmit={handleRegister}>
        <Typography variant="h4" component="h1">Sign up</Typography>

        <Typography>
          Passwords need at least 8 characters, with one uppercase letter, one
          lowercase letter, one number and one symbol (@$!%*?&).
        </Typography>

        <TextField
          required
          id="username"
          label="User name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />

        <TextField
          required
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <TextField
          required
          id="password-again"
          label="Password again"
          type="password"
          value={passwordAgain}
          onChange={(e) => setPasswordAgain(e.target.value)}
        />

        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

        <Button type="submit" variant="contained">Register</Button>
      </Stack>
    </Container>
  );
};

export default SignUpPage;