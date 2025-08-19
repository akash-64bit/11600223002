import { useState } from "react";
import {
  Card, CardContent, TextField, Button, Typography,
  Table, TableHead, TableRow, TableCell, TableBody, Stack, Alert, Snackbar
} from "@mui/material";
import { fetchStats } from "../api/urlService";
import logger from "../../../LoggingMiddleware/loggingMiddleware";

export default function Stats() {
  const [code, setCode] = useState("");
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const data = await fetchStats(code.trim());
      setStats(data);
    } catch (e) {
      setError("Unable to load stats.");
      await logger.error("stats_failed", { code, message: e.message });
    }
  };

  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>Link analytics</Typography>
        <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
          <TextField
            label="Short code (e.g., ab12C)"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <Button variant="contained" onClick={load}>Get stats</Button>
        </Stack>

        {stats && (
          <>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Total Clicks: <strong>{stats.totalClicks ?? "—"}</strong>
            </Typography>

            {Array.isArray(stats.referrers) && stats.referrers.length > 0 && (
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Referrer</TableCell>
                    <TableCell align="right">Clicks</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {stats.referrers.map((r) => (
                    <TableRow key={r.name}>
                      <TableCell>{r.name}</TableCell>
                      <TableCell align="right">{r.count}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </>
        )}
      </CardContent>

      <Snackbar open={!!error} onClose={() => setError("")} autoHideDuration={3000}>
        <Alert severity="error">{error}</Alert>
      </Snackbar>
    </Card>
  );
}
