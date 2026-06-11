import React from "react";
import { NavLink } from "react-router-dom";
import categoryiesService from "./services/categoriesService";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Skeleton from "@mui/material/Skeleton";
import { useQuery } from "@tanstack/react-query";

const Categories = () => {
  const fetchCategories = async () => {
    try {
      const data = await categoryiesService.getCategories();
      return data;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw new Error("Failed to fetch categories");
    }
  };

  const {
    data: categories,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    staleTime: 10 * 60 * 1000,
  });

  if (error) {
    return (
      <Typography color={error} sx={{ p: 4 }}>
        Failed to load categories. Please try again later.
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "flex-start", md: "center" },
        gap: { xs: 1, md: 2 },
        width: "auto",
      }}
    >
      {isLoading
        ? [80, 120, 90, 100].map((width, index) => (
            <Skeleton
              key={index}
              variant="rounded"
              width={width}
              height={30}
              sx={{
                bgcolor: {
                  xs: "rgba(20,20,20,0.1)",
                  md: "rgba(255,255,255,0.1)",
                },
                "&::after": {
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
                },
              }}
            />
          ))
        : categories.map((category) => (
            <NavLink
              key={category._id}
              to={`/category/${category._id}`}
              style={{ textDecoration: "none" }}
            >
              {({ isActive }) => (
                <Box
                  sx={{
                    padding: "2px 12px",
                    color: isActive
                      ? { xs: "black", md: "white" }
                      : { xs: "rgb(15, 10, 15)", md: "rgb(255, 249, 255)" },
                    fontSize: "20px",
                    display: "inline-block",
                    width: "auto",
                    fontWeight: isActive ? "bold" : "normal",
                    borderBottom: isActive
                      ? {
                          xs: "2px solid rgb(15, 49, 17)",
                          md: "2px solid rgb(175, 249, 167)",
                        }
                      : "2px solid transparent",
                    transition: "0.3s",
                  }}
                >
                  {category.name}
                </Box>
              )}
            </NavLink>
          ))}
    </Box>
  );
};

export default Categories;
