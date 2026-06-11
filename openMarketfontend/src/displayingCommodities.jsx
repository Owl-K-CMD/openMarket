import React from "react";
import { useLocation, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useDebounce } from "use-debounce";
//import { useMemo } from "react-router-dom";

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
import SkeletonForCommodities from "./skeletonForCommodities";

//import { useQuery } from "@tanstack/react-query";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";

export const addToCartContactDetailStyle = {
  whiteSpace: "nowrap",
  backgroundColor: "black",
  color: "white",
  fontSize: "clamp(6px, 2vw, 10px)",
  px: { xs: 0, md: 1 },
  maxWidth: "max-content",
  shrink: 0,
  fontWeight: "bold",
  "&:hover": { backgroundColor: "rgb(175, 49, 167)" },
};

const DisplayingCommodities = () => {
  const { ref, inView } = useInView(); 
  const [currentImageIndex, setCurrentImageIndex] = React.useState({});
  const navigate = useNavigate();

  const { categoryId, commodityId } = useParams();

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const search = queryParams.get("search");
  const [debouncedSearch] = useDebounce(search, 500);


  const fetchCommodities = async ({ categoryId, search, cursor }) => {
    if (search) {
      return await commoditiesService.searchCommodities(search);
    }
    if (categoryId) {
      return await commoditiesService.getCommoditiesByCategory(
        categoryId,
        cursor,
      );
    }
    return await commoditiesService.getCommodities(cursor);
  };

  const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ["commodities", categoryId, debouncedSearch],

    queryFn: ({ pageParam = null }) =>
      fetchCommodities({
        categoryId,
        search:debouncedSearch,
        cursor:pageParam,
      }),
    getNextPageParam: (lastPage) =>
    lastPage.nextCursor || undefined,

    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false
  });

  //const commodities = data?.items || data || [];
  //const commodities = data?.pages.flatMap((page) => page.items) || [];
  const commodities = React.useMemo(
  () => data?.pages?.flatMap((page) => page.items) || [],
  [data]
);

  React.useEffect(() => {
  if (inView && hasNextPage && !isFetchingNextPage) {
    fetchNextPage();
  }
}, [inView, hasNextPage, isFetchingNextPage, fetchNextPage,]);

  React.useEffect(() => {
    if (!commodities.length) return; 

    const index = {};

    commodities.forEach((commodities) => {
      index[commodities._id] = 0;
    });

    setCurrentImageIndex(index);
  }, [commodities]);

  const handlePrev = (_id, length) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [_id]: prev[_id] === 0 ? length - 1 : prev[_id] - 1,
    }));
  };

  const handleNext = (_id, length) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [_id]: prev[_id] === length - 1 ? 0 : prev[_id] + 1,
    }));
  };

  if (error) {
    return (
      <Box sx={{ mt: 2, textAlign: "center" }}>
        <Typography variant="h6" color="error">
          Error loading commodities. Please try again later.
        </Typography>
      </Box>
    );
  }
  return (
    <Grid container spacing={2} sx={{ mt: 1, maxWidth: "100%" }}>
      <SearchBox />
      {isLoading
        ? [1, 2, 3, 4, 5].map((item) => (
            <SkeletonForCommodities key={item} />
          ))
        : Array.isArray(commodities) &&
          commodities.map((commodity) => {
            const images = commodity.images || [];
            const currentIndex = currentImageIndex[commodity._id] || 0;
            return (
              <Grid key={commodity._id} size={{ lg: 4, md: 6, xs: 6 }}>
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
                    to={`/commodity/${commodity._id}`}
                    style={{ textDecoration: "none", color: "black" }}
                  >
                    <Box sx={{}}>
                      <MakeWishList
                        commodityId={commodity._id}
                        vendorId={commodity.vendor.id}
                      />
                      {images.length > 0 && (
                        <>
                          <Box
                            loading="lazy"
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
                            handlePrev(commodity._id, images.length);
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
                            handleNext(commodity._id, images.length);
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
                  
                    <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                      {commodity.discountedPrice != commodity.unitPrice &&
                      commodity.discountedPrice ? (
                        <>
                          <Typography
                            variant="body2"
                            color="textSecondary"
                            sx={{ textDecoration: "line-through" }}
                          >
                            ${commodity.unitPrice.toFixed(2).toLocaleString() || "Not specified"}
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
                            ${commodity.discountedPrice.toFixed(2).toLocaleString() || "Not specified"}
                          </Typography>
                        </>
                      ) : (
                        <Typography
                          variant="subtitle1"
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
                          ${commodity.unitPrice || "Not specified"}
                        </Typography>
                      )}
                    </Box>
                  </Link>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      maxWidth: "100%",
                      mx: 1,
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
          })
          }

          <Grid size={12}>
  <div ref={ref} />

  {isFetchingNextPage && (
    <Box sx={{ textAlign: "center", py: 2 }}>
      <Typography>
        Loading more commodities...
      </Typography>
    </Box>
  )}
</Grid>
    </Grid>
  );
};

export default DisplayingCommodities;
