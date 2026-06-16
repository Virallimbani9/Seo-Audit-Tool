import {
  Box,
  Typography,
} from "@mui/material";

function PageDetails({ page }) {
  return (
    <Box sx={{ p: 2 }}>
      <Typography>
        URL: {page.url}
      </Typography>

      <Typography>
        Status: {page.status_code}
      </Typography>

      <Typography>
        Title Length:
        {page.metrics.title_length}
      </Typography>

      <Typography>
        Meta Description Length:
        {
          page.metrics
            .meta_description_length
        }
      </Typography>

      <Typography>
        H1 Count:
        {page.metrics.h1_count}
      </Typography>

      <Typography>
        Internal Links:
        {
          page.metrics
            .internal_link_count
        }
      </Typography>
    </Box>
  );
}

export default PageDetails;