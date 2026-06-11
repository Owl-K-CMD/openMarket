import React from "react";
import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Grid from "@mui/material/Grid";
import commodityService from "./services/commoditiesServices";

const HotDealsOnLargeScreen = () => {
  const [hotDeals, setHotDeals] = React.useState([]);
  const [cursor, setCursor] = React.useState(null);
  const [hasMore, setHasMore] = React.useState(true);

  React.useEffect(() => {
    const fetchedHotDeals = async () => {
      try {
        const data = await commodityService.getCommodities(cursor);
        const commodities = data.items || [];
        const hotDealsItems = commodities.filter(
          (commodity) =>
            commodity.discountedPrice &&
            commodity.discountedPrice < commodity.unitPrice,
        );

        setHotDeals((prev) => {
          const existingIds = new Set(prev.map((item) => item.id));

          const filteredItems = hotDealsItems.filter(
            (item) => !existingIds.has(item.id),
          );

          return [...prev, ...filteredItems];
        });

        setCursor(data.nextCursor);
        setHasMore(data.hasMore);
      } catch (error) {
        console.error("Error fetching hot deals:", error);
        if (error.response && error.response.status === 404) {
          setHotDeals([]);
        }
      }
    };
    fetchedHotDeals();
  }, []);

  if (hotDeals.length === 0) return;

  return (
    <Box
      sx={{
        border: 1,
        borderColor: "grey.300",
        borderRadius: 2,
        minWidth: "100%",
        //width: "max-content",
        mt: -5,
        background:
          "linear-gradient(to right, rgb(25, 9, 15), rgb(90, 99, 99))",
      }}
    >
      <Typography
        sx={{
          fontSize: 24,
          fontWeight: "bold",
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        Hot Deals
      </Typography>
      <Grid container spacing={1} sx={{ width: "100%" }}>
        {hotDeals.map((deal) => (
          <Grid size={6} key={deal.id} sx={{ p: 1 }}>
            <Link
              to={`/commodity/${deal.id}`}
              style={{ textDecoration: "none", color: "black" }}
            >
              <Card>
                <CardMedia
                  component="img"
                  height="140"
                  image={deal.images[0]}
                  alt={deal.title}
                />
                <CardContent>
                  <Typography variant="h6">{deal.title}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Original Price: ${deal.unitPrice.toFixed(2)}
                  </Typography>
                  <Typography variant="body1" color="error">
                    Discounted Price: ${deal.discountedPrice.toFixed(2)}
                  </Typography>
                </CardContent>
              </Card>
            </Link>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default HotDealsOnLargeScreen;
