import React from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Grid,
} from "@mui/material";
import commodityService from "./services/commoditiesServices";

const HotDealsOnLargeScreen = () => {
  const [hotDeals, setHotDeals] = React.useState([]);

  React.useEffect(() => {
    const fetchedHotDeals = async () => {
      try {
        const commodities = await commodityService.getCommodities();
        const hotDeals = commodities.filter(
          (commodity) => commodity.discountedPrice < commodity.unitPrice,
        );
        setHotDeals(hotDeals);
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
        width: "100%",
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
