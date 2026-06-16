import {
  Grid,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

function SummaryCards({ summary }) {
  const cards = [
    {
      title: "Missing Titles",
      value: summary.missing_titles,
    },
    {
      title: "Multiple H1",
      value: summary.multiple_h1,
    },
    {
      title: "Noindex Pages",
      value: summary.noindex_pages,
    },
    {
      title: "Non 200 Pages",
      value: summary.non_200_pages,
    },
  ];

  return (
    <Grid container spacing={2}>
      {cards.map((card) => (
        <Grid
          item
          xs={12}
          md={3}
          key={card.title}
        >
          <Card>
            <CardContent>
              <Typography
                color="text.secondary"
              >
                {card.title}
              </Typography>

              <Typography variant="h4">
                {card.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default SummaryCards;