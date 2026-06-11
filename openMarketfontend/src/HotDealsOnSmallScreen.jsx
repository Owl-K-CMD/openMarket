import React from "react";
import { Link } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import commodityService from "./services/commoditiesServices";

const HotDeals = () => {
  const [hotDeals, setHotDeals] = React.useState([]);
  const [cursor, setCursor] = React.useState([]);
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
        borderRadius: { xs: 0, md: 2 },
        margin: { xs: 0, md: 2 },
        maxWidth: "100%",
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
          color: "white",
          p: 2,
        }}
      >
        Hot Deals
      </Typography>
      <Divider sx={{ backgroundColor: "white" }} />
      <Box
        sx={{
          display: "flex",
          gap: 1,
          overflowX: "auto",
          scrollBehavior: "smooth",
          pb: 2,
          "&::-webkit-scrollbar": { height: "8px" },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "rgb(204, 204, 204)",
            borderRadius: "4px",
            height: "10%",
          },
        }}
      >
        {hotDeals.map((deal) => (
          <Box
            key={deal.id}
            sx={{ display: "flex", flexDirection: "row", alignItems: "center" }}
          >
            <Link
              to={`/commodity/${deal.id}`}
              style={{ textDecoration: "none", color: "black" }}
            >
              <Box
                sx={{
                  border: 1,
                  borderColor: "grey.300",
                  borderRadius: 2,
                  backgroundColor: "white",
                  height: "1000%",
                }}
              >
                <Box
                  component="img"
                  src={deal.images[0] || "/fallback.jpg"}
                  alt={deal.title}
                  sx={{ height: 150, objectFit: "cover", borderRadius: 2 }}
                />
                <Box sx={{ p: 1, backgroundColor: "rgb(240, 240, 240)" }}>
                  <Typography variant="h6">{deal.title}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    Original Price: ${deal.unitPrice.toFixed(2)}
                  </Typography>
                  <Typography variant="body1" color="error">
                    Discounted Price: ${deal.discountedPrice.toFixed(2)}
                  </Typography>
                </Box>
              </Box>
            </Link>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default HotDeals;
