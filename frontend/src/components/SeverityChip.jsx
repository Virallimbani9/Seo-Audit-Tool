import { Chip } from "@mui/material";

function SeverityChip({ issue }) {
  let color = "success";

  if (
    issue.includes("MISSING") ||
    issue.includes("NOINDEX")
  ) {
    color = "error";
  } else if (
    issue.includes("INVALID")
  ) {
    color = "warning";
  }

  return (
    <Chip
      label={issue}
      color={color}
      size="small"
    />
  );
}

export default SeverityChip;