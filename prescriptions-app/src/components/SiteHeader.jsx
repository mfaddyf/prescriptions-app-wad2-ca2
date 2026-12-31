import { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";

const Header = () => {
  const context = useContext(AuthContext);

  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: "#00695c", mb: 4 }}>
      <Toolbar sx={{ justifyContent: "space-between", flexWrap: "wrap", gap: 1, py: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            sx={{ color: "inherit", textDecoration: "none", fontWeight: "bold" }}
          >
            My Prescriptions
          </Typography>

          <Box component="nav" sx={{ display: "flex", flexWrap: "wrap" }}>
            {context.isAuthenticated ? (
              <>
                <Button color="inherit" component={Link} to="/prescriptions">
                  Prescriptions
                </Button>
                <Button color="inherit" component={Link} to="/prescriptions/add">
                  Add new
                </Button>
                <Button color="inherit" component={Link} to="/profile">
                  Profile
                </Button>
              </>
            ) : (
              <>
                <Button color="inherit" component={Link} to="/login">
                  Log in
                </Button>
                <Button color="inherit" component={Link} to="/signup">
                  Sign up
                </Button>
              </>
            )}
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {context.isAuthenticated ? (
            <>
              <Typography>Welcome {context.userName}!</Typography>
              <Button color="inherit" variant="outlined" onClick={context.signout}>
                Sign out
              </Button>
            </>
          ) : (
            <Typography>You are not logged in</Typography>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;