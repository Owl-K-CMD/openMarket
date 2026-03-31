import react from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import { Link, Routes, Route } from "react-router-dom";

const categories = [
  {
    name: "Fashion",
    description: "Trendy clothing and accessories from top vendors",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050"
  },
  {
    name: "Electronics",
    description: "Latest gadgets and electronic devices",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475"
  },
  {
    name: "Groceries",
    description: "Fresh produce and daily essentials",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e"
  }
];

const CategoryCard = () => {
  const [selectedCategory, setSelectedCategory] = react.useState(null);

  return (
    <Box sx={{ padding: "40px" }}>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Shop by Category
      </Typography>
      <Grid container spacing={3}>
        {categories.map((category) => (
          <Grid key={category.name} size={{ xs: 12, md: 4 }}>
            <Box
              sx={{ position: "relative", height: "250px", borderRadius: "16px",  overflow: "hidden",
                /*backgroundImage: `url(${category.image})`,*/ backgroundSize: "cover", backgroundPosition: "center"}} >
              <Box
                sx={{ position: "absolute", inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.2))"}}/>
              <Box
                sx={{ position: "absolute", bottom: 20, left: 20, color: "white" }}>
                <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                  {category.name}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  {category.description}
                </Typography>
                <Button variant="contained" size="small" component={Link} to={`/categories/${category.name}`}
                  sx={{ backgroundColor: "white", color: "black", textTransform: "none",
                    fontWeight: "bold", "&:hover": { backgroundColor: "rgb(230, 200, 228)" } }} >
                  Browse Now →
                </Button>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
    );
    };

export default CategoryCard;