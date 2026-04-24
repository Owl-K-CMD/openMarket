import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import GetAllVendor from "./getAllVendor";

const GetVendorDrawer = ({ open, onClose }) => {

    return (
      <Drawer anchor="left" open={open} onClose={onClose}
      /*
        sx={{
          zIndex: 12444,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
          position: 'relative',
          transition: "0.3s",
          overflowX: "hidden",
          backgroundColor: 'rgb(23, 251, 255)',
            }
      }}*/>
        <Typography variant="h5" sx={{ p: 2 }}>Select receiver</Typography>
        <Box onClick={onClose}>
          <GetAllVendor />
        </Box>
      </Drawer>
    );
  }

export default GetVendorDrawer;