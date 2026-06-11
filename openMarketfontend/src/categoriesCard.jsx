import React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import { Link, Routes, Route } from "react-router-dom";
import categoryService from "./services/categoriesService";
import { useQuery } from "@tanstack/react-query";

const CategoryCard = () => {

  const fetchCategories = async () => {
    try {
      const data = await categoryService.getCategories();
      return data;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw new Error("Failed to fetch categories");
    }
  }

  const { data: categories, isLoading, error } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    staleTime: 10 * 60 * 1000, // Cache for 10 minutes
  });

   if (error) {
    return <Typography color= {error} sx={{ p: 4 }}>Failed to load categories. Please try again later.</Typography>;
  }

  return (
    <Box sx={{ p: 4, display: {xs: 'none', md: 'block'} }}>
      <Typography variant="h4" sx={{ mb: 1 }}>
        Shop by Category
      </Typography>
      <Box
        sx={{
          display: "flex",
          gap: 3,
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
        {isLoading ? (
  [1, 2, 3, 4, 5].map((item) => (
              <Box
      key={item}
      sx={{
        minWidth: { xs: 70, md: 300 },
        flexShrink: 0,
      }}
    >
      <Box
        sx={{
          position: "relative",
          height: { xs: 100, md: 250 },
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        <Skeleton
          variant="rectangular"
          width="100%"
          height="100%"
        />

        <Box
          sx={{
            position: "absolute",
            bottom: 20,
            left: 20,
            width: "80%",
          }}
        >
          <Skeleton width="60%" height={40} />
          
          <Skeleton
            variant="rounded"
            width={120}
            height={36}
            sx={{ mt: 1 }}
          />
        </Box>
      </Box>
    </Box>
            ))
        ) : (
        categories.map((category) => (
          <Box
            key={category.name}
            sx={{
              minWidth: {xs: 70, md: 300},
              flexShrink: 0,
            }}
          >
            <Box
              sx={{
                position: "relative",
                height: {xs: 100, md: 250},
                  //height: 250,
                borderRadius: "16px",
                overflow: "hidden",
                backgroundImage: `url(${category.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.2))",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: 20,
                  left: 20,
                  color: "white",
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                  {category.name}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  {category.description}
                </Typography>
                <Button
                  variant="contained"
                  size="small"
                  component={Link}
                  to={`/category/${category._id}`}
                  sx={{
                    backgroundColor: "white",
                    color: "black",
                    textTransform: "none",
                    fontWeight: {xs: 300, md: "bold"},
                    "&:hover": { backgroundColor: "rgb(230, 200, 228)" },
                  }}
                >
                  Browse Now →
                </Button>
              </Box>
            </Box>
          </Box>
        )))}
      </Box>
    </Box>
  );
};

export default CategoryCard;
