import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const IsWaiting = () => {
  return (
    <Box
      sx={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 2,
      }}
    >
      <CircularProgress />

      <Typography variant="h6">
        Creating your account...
      </Typography>

      <Typography>
        Please wait while we upload your profile picture and send the verification email.
      </Typography>
    </Box>
  );
}

export default IsWaiting;