import { useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Typography, Container, Button, Alert, Box } from "@mui/material";
import Home from "./pages/Home";
import Stats from "./pages/Stats";
import logger from "../../LoggingMiddleware/loggingMiddleware";

export default function App() {
  const location = useLocation();

  // Log whenever the route changes
  useEffect(() => {
    logger.event("route_change", { pathname: location.pathname });
  }, [location]);

  // Check if app is running on localhost:3000
  const validPort = window.location.hostname === "localhost" && window.location.port === "3000";

  return (
    <>
      {/* Top navigation bar */}
      <AppBar position="sticky" elevation={0}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            URL Shortener
          </Typography>
          {/* Navigation buttons */}
          <Button color="inherit" component={Link} to="/">Shorten</Button>
          <Button color="inherit" component={Link} to="/stats">Analytics</Button>
        </Toolbar>
      </AppBar>

      {/* Show warning if port is wrong */}
      {!validPort && (
        <Box sx={{ p: 2 }}>
          <Alert severity="error">
            App must run on http://localhost:3000. Current: {window.location.host}
          </Alert>
        </Box>
      )}

      {/* Page content area */}
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stats" element={<Stats />} />
        </Routes>
      </Container>
    </>
  );
}
