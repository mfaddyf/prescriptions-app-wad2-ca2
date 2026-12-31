import { useContext, useState } from "react";
import { Link, Navigate, useLocation } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { Alert, Button, Container, Stack, TextField, Typography } from "@mui/material";

const LoginPage = () => {
    const context = useContext(AuthContext);
    const location = useLocation();

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleLogin = async (event) => {
        event.preventDefault();
        setErrorMessage("");
        try {
            const result = await context.authenticate(userName.trim(), password);
            if (!result.token) setErrorMessage(result.msg);
        } catch {
            setErrorMessage("Could not reach the server. Is the API running?");
        }
    };

    // after login, go back to the protected page the user asked for, or to the list
    const from = location.state?.from.pathname || "/prescriptions";

    if (context.isAuthenticated) {
        return <Navigate to={from} replace />;
    }

    return (
        <Container component="main" maxWidth="xs">
            <Stack component="form" spacing={2} onSubmit={handleLogin}>
                <Typography variant="h4" component="h1">Log in</Typography>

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

                {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

                <Button type="submit" variant="contained">Log in</Button>

                <Typography>
                    Not registered? <Link to="/signup">Sign up</Link>
                </Typography>
            </Stack>
        </Container>
    );
};

export default LoginPage;