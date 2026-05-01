import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const DisplayingCommoditiesWithAttributes = ({ commodity }) => {
  if (!commodity.attributes) return null;

  let attributes = commodity.attributes;

  if (typeof attributes === "string") {
    try {
      attributes = JSON.parse(attributes);
    } catch (err) {
      console.error("Invalid attributes JSON:", err);
      return null;
    }
  }

  return (

    <Box sx={{ mt: 2 }}>
      {Object.entries(attributes).map(([key, value]) => (
        <Typography key={key} sx={{ fontSize: 14 }}>
          <strong>{key}:</strong> {value}
        </Typography>
      ))}
    </Box>
  );
};

export default DisplayingCommoditiesWithAttributes;