import { useState } from "react";
import {
  Card, CardContent, CardActions,
  TextField, Button, Typography, Stack, Snackbar, Alert
} from "@mui/material";
import { shortenUrl } from "../api/urlService";
import logger from "../../../LoggingMiddleware/loggingMiddleware";

export default function Home() {
  const [url, setUrl] = useState("");
  const [short, setShort] = useState("");
  const [error, setError] = useState("");

  const validateUrl = (value) => {
    try { new URL(value); return true; } 
    catch { return false; }
  };

  const onShorten = async () => {
    if (!validateUrl(url)) {
      setError("Please enter a valid URL.");
      await logger.warn("shorten_invalid_url", { url });
      return;
    }
    try {
      const res = await shortenUrl(url); // backend returns { shortUrl }
      setShort(res.shortUrl);
    } catch (e) {
      setError("Failed to shorten. Try again.");
    }
  };

  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>Paste a long URL</Typography>
        <Stack direction="row" spacing={2}>
          <TextField
            fullWidth
            label="https://example.com/super/long/path"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <Button onClick={onShorten} variant="contained">Shorten</Button>
        </Stack>

        {short && (
          <Typography sx={{ mt: 3 }}>
            Short URL: <strong>{short}</strong>
          </Typography>
        )}
      </CardContent>
      <CardActions />
      <Snackbar open={!!error} onClose={() => setError("")} autoHideDuration={3000}>
        <Alert severity="error">{error}</Alert>
      </Snackbar>
    </Card>
  );
}
