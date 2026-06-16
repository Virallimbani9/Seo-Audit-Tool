import { useState } from "react";

import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";

import { startAudit } from "../api/auditApi";

import { useNavigate } from "react-router-dom";

function Home() {
  const [url, setUrl] = useState("");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!url) return;

    try {
      setLoading(true);

      const res = await startAudit({ url });

      navigate(`/audit/${res.data.audit_id}`);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Paper
        sx={{
          mt: 10,
          p: 4,
          textAlign: "center",
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
        >
          Technical SEO Audit
        </Typography>

        <Typography color="text.secondary">
          Enter a website URL and run
          a technical SEO scan.
        </Typography>

        <TextField
          fullWidth
          label="Website URL"
          sx={{ mt: 4 }}
          value={url}
          onChange={(e) =>
            setUrl(e.target.value)
          }
        />

        <Button
          sx={{ mt: 3 }}
          variant="contained"
          onClick={handleSubmit}
        >
          {loading ? (
            <CircularProgress size={20} />
          ) : (
            "Run Audit"
          )}
        </Button>
      </Paper>
    </Container>
  );
}

export default Home;