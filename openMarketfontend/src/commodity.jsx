import React from "react";
import { useParams } from "react-router-dom";
import { Button, Typography, Box } from "@mui/material";
import Divider from "@mui/material/Divider";

import commoditiesService from "./services/commoditiesServices";
import MakeWishList from "./wishList/makeWishList";
import AddToCartButton from "./cart/addToCart";
import DisplayingCommodities from "./displayingCommodities";
import DisplayingCommoditiesWithAttributes from "./DisplayingCommoditiesWithAttributes";

import { useQuery } from "@tanstack/react-query";

const Commodity = () => {
  const { commodityId } = useParams();

const fetchedCommodity = async() => {
  try {
    const data = await commoditiesService.getCommodityById(commodityId);
    return data;
  } catch (err) {
    console.log("fetch commodity failed:", err);
    throw new Error("Fetch commodity failed, Try again later");
  }
};

const { data: commodity, isLoading, error } = useQuery({
  queryKey: ["commodity", commodityId],
  queryFn: fetchedCommodity,
  staleTime: 5 * 60 * 1000,
});

  if (!commodity) return <Typography>Loading...</Typography>;

  return (
    <Box sx={{ mt: 3, ml: { xs: 0, md: 3 }}}>
      <Box
        sx={{
          display: "flex",
          gap: { xs: 0, md: 4 },
          mb: 2,
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <Box
          component="img"
          sx={{ height: "auto", ml: 1, borderRadius: 2 }}
          src={commodity.images[0]}
          alt={commodity.title}
        />
        <Box
          sx={{
            mt: 3,
          }}
        >
          <Typography sx={{ display: "flex", color: "rgba(90, 90, 90, 1)" }}>
            Sold by:
            <Typography
              component="span"
              sx={{
                fontWeight: "bold",
                fontSize: 15,
                color: "rgb(40, 40, 40 )",
              }}
            >
              {" "}
              {commodity.vendor?.name}
            </Typography>
          </Typography>
          <Typography
            sx={{ fontWeight: "bold", fontSize: 25, color: "rgb(40, 40, 40 )" }}
          >
            {commodity.title}
          </Typography>

          {commodity.discountedPrice ? (
            <>
              <Typography
                variant="body2"
                color="textSecondary"
                sx={{ textDecoration: "line-through" }}
              >
                ${commodity.unitPrice.toFixed(2)}
              </Typography>
              <Typography variant="body1" color="error">
                ${commodity.discountedPrice.toFixed(2)}
              </Typography>
            </>
          ) : (
            <Typography
              variant="subtitle1"
              color="red"
              sx={{
                background:
                  "linear-gradient(to right, rgba(100, 100, 150, 0.2), rgba(40, 50, 50, 0.2))",
                pl: 2,
                pr: 2,
                border: 1,
                borderColor: "divider",
                borderRadius: 1,
              }}
            >
              ${commodity.unitPrice || "Not specified"}
            </Typography>
          )}

          <Typography
            sx={{
              fontWeight: "bold",
              fontSize: 15,
              color: "rgb(40, 254, 40 )",
            }}
          >
            {commodity.stock} in stock
          </Typography>
          <Typography>{commodity.description}</Typography>
          <DisplayingCommoditiesWithAttributes commodity={commodity} />
          <MakeWishList
            commodityId={commodity.id}
            vendorId={commodity.vendor.id}
          />
          <AddToCartButton
            commodityId={commodity.id}
            vendorId={commodity.vendor.id}
          />
        </Box>
      </Box>
      <Divider />
      <Typography
        variant="h3"
        sx={{ fontWeight: "bold", fontSize: "12", m: 2, whiteSpace: "nowrap" }}
      >
        Similar product{" "}
      </Typography>
      <DisplayingCommodities category= {commodity.categoryId} />
    </Box>
  );
};

export default Commodity;
