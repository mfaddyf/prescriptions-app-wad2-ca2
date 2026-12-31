import { useContext } from "react";
import { AuthContext } from '../contexts/authContext';
import { Link } from "react-router";
import { Button, Container, Stack, Typography } from "@mui/material";

const StartPage = () => {
    const context = useContext(AuthContext);

    return (
        <Container component="main" maxWidth="sm" sx={{ textAlign: 'center' }}>
            <Typography variant="h4" component="h1" gutterBottom>
                Keep track of your prescriptions
            </Typography>
            <Typography sx={{ mb: 3 }}>
                Save each prescription with its medicine, prescriber, dosage and repeats, and see
                which ones are still waiting to be dispensed.
            </Typography>
            <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
                {context.isAuthenticated ? (
                    <Button variant="contained" component={Link} to="/prescriptions">
                        View my prescriptions
                    </Button>
                ) : (
                    <>
                        <Button variant="contained" component={Link} to="/login">Log in</Button>
                        <Button variant="outlined" component={Link} to="/signup">Sign up</Button>
                    </>
                )}
            </Stack>
        </Container>
    );
};

export default StartPage;