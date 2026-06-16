import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Stack,
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import SeverityChip from "./SeverityChip";

import PageDetails from "./PageDetails";

function AuditTable({ pages }) {
  return (
    <>
      {pages.map((page, index) => (
        <Accordion key={index}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
          >
            <Typography>
              {page.url}
            </Typography>
          </AccordionSummary>

          <AccordionDetails>
            <Stack
              direction="row"
              spacing={1}
              mb={2}
            >
              {page.issues.map(
                (issue) => (
                  <SeverityChip
                    key={issue}
                    issue={issue}
                  />
                )
              )}
            </Stack>

            <PageDetails page={page} />
          </AccordionDetails>
        </Accordion>
      ))}
    </>
  );
}

export default AuditTable;