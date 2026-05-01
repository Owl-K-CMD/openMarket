import React from "react";
import { useLocation, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";

import commoditiesService from "./services/commoditiesServices";
import { useParams } from "react-router-dom";
import AddToCartButton from "./cart/addToCart";
import MakeWishList from "./wishList/makeWishList";
import SearchBox from "./searchBox";

export const addToCartContactDetailStyle = {
  whiteSpace: "nowrap",
  backgroundColor: "black",
  color: "white",
  fontSize: "clamp(6px, 2vw, 10px)",
  px: {xs: 0, md: 1},
  maxWidth: "max-content",
  shrink: 0,
  fontWeight: "bold",
  "&:hover": { backgroundColor: "rgb(175, 49, 167)" },
};

const DisplayingCommodities = () => {
  const [commodities, setCommodities] = React.useState([]);
  const [currentImageIndex, setCurrentImageIndex] = React.useState({});
  const navigate = useNavigate();

  const { categoryId } = useParams();
  const { commodityId } = useParams();

  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const search = queryParams.get("search");

  React.useEffect(() => {
    const fetchCommodities = async () => {
      try {
        let data;
        if (search) {
          data = await commoditiesService.searchCommodities(search);
        } else if (categoryId) {
          data = await commoditiesService.getCommoditiesByCategory(categoryId);
        } else {
          data = await commoditiesService.getCommodities();
        }
        setCommodities(data);

        const initialIndexes = {};
        if (Array.isArray(data)) {
          data.forEach((c) => {
            initialIndexes[c.id] = 0;
          });
        }
        setCurrentImageIndex(initialIndexes);
      } catch (error) {
        console.error("Error fetching commodities:", error);
      }
    };
    fetchCommodities();
  }, [categoryId, search]);

  const handlePrev = (id, length) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [id]: prev[id] === 0 ? length - 1 : prev[id] - 1,
    }));
  };

  const handleNext = (id, length) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [id]: prev[id] === length - 1 ? 0 : prev[id] + 1,
    }));
  };

  return (
    <Grid container spacing={2} sx={{ mt: 1, maxWidth: "100%" }}>
      <SearchBox />
      {Array.isArray(commodities) &&
        commodities.map((commodity) => {
          const images = commodity.images || [];
          const currentIndex = currentImageIndex[commodity.id] || 0;
          return (
            <Grid key={commodity.id} size={{ lg: 4, md: 6, xs: 6 }}>
              <Box
                sx={{
                  borderRadius: 3,
                  boxShadow: 3,
                  bgcolor: "background.paper",
                  transition: "0.3s",
                  "&:hover": { boxShadow: 6, transform: "translateY(-2px)" },
                }}
              >
                <Link
                  to={`/commodity/${commodity.id}`}
                  style={{ textDecoration: "none", color: "black" }}
                >
                  <Box sx={{}}>
                    <MakeWishList
                      commodityId={commodity.id}
                      vendorId={commodity.vendor.id}
                    />
                    {images.length > 0 && (
                      <>
                        <Box
                          component="img"
                          src={images[currentIndex]}
                          alt={commodity.title}
                          sx={{
                            width: "100%",
                            //height: 200,
                            objectFit: "cover",
                            borderRadius: 2,
                          }}
                        />
                      </>
                    )}
                  </Box>
                  {images.length > 1 && (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        backgroundColor: "rgba(100, 100, 100, 0.4)",
                        fontSize: 10,
                        p: 0.5,
                        borderRadius: "0 0 8px 8px",
                        color: "black",
                        mb: 1,
                      }}
                    >
                      <Button
                        sx={{
                          color: "black",
                          minWidth: "30px",
                          fontSize: 10,
                          backgroundColor: "rgba(200, 200, 200, 0.6)",
                          "&:hover": {
                            backgroundColor: "rgba(200, 200, 200, 0.8)",
                          },
                        }}
                        onClick={(e) => {
                          handlePrev(commodity.id, images.length);
                          e.stopPropagation();
                          e.preventDefault();
                        }}
                      >
                        <ArrowCircleLeftIcon /> Prev{" "}
                      </Button>
                      <Button
                        sx={{
                          color: "black",
                          minWidth: "30px",
                          fontSize: 10,
                          backgroundColor: "rgba(200, 200, 200, 0.6)",
                          "&:hover": {
                            backgroundColor: "rgba(200, 200, 200, 0.8)",
                          },
                        }}
                        onClick={(e) => {
                          handleNext(commodity.id, images.length);
                          e.stopPropagation();
                          e.preventDefault();
                        }}
                      >
                        Next <ArrowCircleRightIcon />
                      </Button>
                    </Box>
                  )}

                  <Typography
                    variant="span"
                    sx={{
                      //m: 1,
                      mt: 1,
                      mb: 1,
                      p: 1,
                      fontSize: 16,
                      flexWrap: "nowrap",
                      fontWeight: "bold",
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 1,
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      textAlign: "center",
                      backgroundColor: "rgba(200, 200, 200, 0.2)",
                    }}
                  >
                    {commodity.title}
                  </Typography>
{/*
                  <Typography
                    sx={{
                      fontSize: 11,
                      color: "primary",
                      textAlign: "center",
                      mt: 1,
                    }}
                  >
                    {commodity.description}{" "}
                  </Typography>
*/}
                  <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                    {commodity.discountedPrice != commodity.unitPrice &&
                    commodity.discountedPrice ? (
                      <>
                        <Typography
                          variant="body2"
                          color="textSecondary"
                          sx={{ textDecoration: "line-through" }}
                        >
                          ${commodity.unitPrice.toFixed(2)}
                        </Typography>
                        <Typography
                          variant="body1"
                          color="error"
                          sx={{
                            pl: 2,
                            pr: 2,
                            border: 1,
                            borderColor: "divider",
                            borderRadius: 1,
                            fontWeight: "bold",
                            fontSize: 16,
                          }}
                        >
                          ${commodity.discountedPrice.toFixed(2)}
                        </Typography>
                      </>
                    ) : (
                      <Typography
                        variant="subtitle1"
                        color="error"
                        sx={{
                          //background: 'linear-gradient(to right, rgba(200, 200, 250, 0.6), rgba(240, 250, 250, 0.2))',
                          pl: 2,
                          pr: 2,
                          border: 1,
                          borderColor: "divider",
                          borderRadius: 1,
                          fontWeight: "bold",
                          fontSize: 16,
                        }}
                      >
                        ${commodity.unitPrice || "Not specified"}
                      </Typography>
                    )}
                  </Box>
                </Link>
                <Box
                  sx={{
                    display: "flex",
                    //gap: {xs: 0, md: 2},
                    justifyContent: "space-between",
                    maxWidth: "100%",
                    mx: 1,
                    //border:1,
                    //borderColor: "red",
                    pb: 2,
                    pr: { xs: 0, md: 2 },
                    pl: { xs: 0, md: 2 },
                  }}
                >
                  <AddToCartButton
                    commodityId={commodity.id}
                    price={commodity.unitPrice}
                  />
                  <Link to={`/chat/${commodity.id}`}>
                    <Button
                      variant="contained"
                      sx={addToCartContactDetailStyle}
                    >
                      Contact Seller
                    </Button>
                  </Link>
                </Box>
              </Box>
            </Grid>
          );
        })}
    </Grid>
  );
};

export default DisplayingCommodities;
