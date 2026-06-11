import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { LinkStyle } from "./buyerLayOut";

const ButtonStyle={
  color: 'rgb(55, 55, 55)',
  fontSize: 18,
  border: '1px solid white',
  borderRadius: '6px',
  padding: '4px 8px',
  transition: '0.3s',
  backgroundColor: 'rgba(255, 255, 255, 0.6)',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderColor: 'rgba(255, 255, 255, 0.8)',
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: 'bold',
  }
}

const Home = () => {
  return (
    <Box sx={{ p: {sx: 1, md: 4}, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, boxShadow: 3,
      background: 'linear-gradient(to right, rgb(1, 11, 24), rgb(0, 0, 12))', color: 'white',
    }}>
      <Typography variant="h5" align="center"
        sx={{ mt: 4, fontWeight: 'bold', whiteSpace: 'nowrap', flexGrow: 1, flexShrink: 1}}>
        Welcome to Open Market
      </Typography>
      <Typography variant="body1" align="center" sx={{ mt: 2, color: 'rgb(230, 340, 255)' }}>
        Discover products from trusted vendors across all categories.
        Quality, variety, and great prices all in one place.
      </Typography>
      <Typography variant="h5" align="center" sx={{ mt: 2, fontStyle: 'italic', color: 'rgb(200, 200, 255)' }}>
      Open Market provides also a platform for vendors to sell their products and reach a wider audience.
      Join us today and experience the best of online shopping! 
      <Link style={LinkStyle} to="/become-seller">
      <Button sx={ButtonStyle}>Become a Seller</Button></Link>
      </Typography>
    </Box>
  )
}

export default Home