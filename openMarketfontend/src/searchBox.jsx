import SearchIcon from "@mui/icons-material/Search";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { useNavigate } from "react-router-dom";
import React from "react";

const SearchBox = () => {
  const [search, setSearch] = React.useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      navigate(`/?search=${search}`);
    }
  };

  return (
    <Box
      sx={{
        ml: 2,
        width: "90%",
        borderRadius: 1,
        backgroundColor: "rgb(20, 20, 20)",
        color: "white",
        display: "flex",
        alignItems: "center",
        gap: 1,
        padding: "0 8px",
      }}
    >
      <SearchIcon />
      <TextField
        sx={{
          width: "100%",
          color: "white",
          "& .MuiInputBase-root": { color: "white", fontSize: 19 },
          "& .MuiInputLabel-root.Mui-focused": {
            color: "rgba(200, 200, 200, 0.5)",
          },
        }}
        label="Search vendor, category, commodity, etc..."
        variant="filled"
        id="filled-basic"
        color="secondary"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={handleSearch}
      />
    </Box>
  );
};

export default SearchBox;
