import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getAudit } from "../api/auditApi";

import {
  Container,
  Typography,
  CircularProgress,
  Box,
} from "@mui/material";

import SummaryCards from "../components/SummaryCards";
import AuditTable from "../components/AuditTable";

function AuditResult() {
  const { id } = useParams();

  const [audit, setAudit] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAudit = async () => {
      try {
        const res = await getAudit(id);
        setAudit(res.data);
      } catch (error) {
        console.error("Failed to load audit:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadAudit();
    }
  }, [id]);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        mt={5}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!audit) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography color="error">
          Failed to load audit data.
        </Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography
        variant="h4"
        gutterBottom
      >
        Audit Overview
      </Typography>

      <Typography
        color="text.secondary"
        mb={3}
      >
        {audit.url}
      </Typography>

      <SummaryCards
        summary={audit.summary}
      />

      <Typography
        variant="h5"
        mt={5}
        mb={2}
      >
        Page Breakdown
      </Typography>

      <AuditTable pages={audit.pages} />
    </Container>
  );
}

export default AuditResult;