import React from "react";
import { NavLink } from "react-router-dom";
import categoryiesService from "./services/categoriesService";
import { Box } from "@mui/material";

const Categories = () => {
  const [categoriesFromDB, setCategoriesFromDB] = React.useState([]);

  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryiesService.getCategories();
        setCategoriesFromDB(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <Box
          sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "flex-start", md: "center" },
        gap: { xs: 1, md: 2 },
        width: "auto",
      }}>
      {categoriesFromDB.map((category) => (
        <NavLink
          key={category.id}
          to={`/category/${category.id}`}
          style={{ textDecoration: "none",
           }}
        >
          {({isActive}) => (
          <Box
          sx={{
            padding: "2px 12px",
            color: isActive
              ? { xs: "black", md: "white"}
              : { xs:"rgb(15, 10, 15)", md:"rgb(255, 249, 255)"},
            fontSize: "20px",
            display: "inline-block",
            width: "auto",
            fontWeight: isActive ? "bold" : "normal",
            borderBottom: isActive
              ? {xs:"2px solid rgb(15, 49, 17)", md:"2px solid rgb(175, 249, 167)"}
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
