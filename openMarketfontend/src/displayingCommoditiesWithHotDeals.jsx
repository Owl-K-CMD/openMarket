import HotDealsOnLargeScreen from "./HotDealsOnLargeScreen";
import HotDealsOnSmallScreen from "./HotDealsOnSmallScreen";
import DisplayingCommodities from "./displayingCommodities";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const DisplayingCommoditiesWithHotDeals = () => {
  return (
    <Box
      sx={{
        mt: 2,
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: { xs: "center", md: "space-between" },
      }}
    >
      <Box sx={{ display: { xs: "block", md: "none" } }}>
        <HotDealsOnSmallScreen />
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: { xs: "100%", md: "70%" },
          borderRadius: 2,
          p: 2,
        }}
      >
        <Box
          sx={{
            //mt: 1,
            width: "100%",
            textAlign: "center",
            }}
        >
          <Typography
            sx={{ fontWeight: 600, fontSize: 14, whiteSpace: "nowrap" }}
          >
            {" "}
            Featured products
          </Typography>
          <Typography sx={{ fontSize: 11, whiteSpace: "nowrap" }}>
            Handpicked products just for you
          </Typography>
        </Box>
        <DisplayingCommodities />
      </Box>
      <Box sx={{ display: { xs: "none", md: "block" }, maxWidth: "30%" }}>
        <HotDealsOnLargeScreen />
      </Box>
    </Box>
  );
};
export default DisplayingCommoditiesWithHotDeals;
