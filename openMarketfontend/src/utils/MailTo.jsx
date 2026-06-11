import { useLocation } from "react-router-dom"; 
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

const MailTo = () => {
  const location = useLocation();

const email = location.state?.email || "";

const openMailbox = () => {
  const domain = email.split("@")[1]?.toLowerCase();

  let url = null;

  switch (domain) {
    case "gmail.com":
      url = "https://mail.google.com/mail/u/0/#inbox";
      break;

    case "outlook.com":
    case "hotmail.com":
    case "live.com":
      url = "https://outlook.live.com/mail/";
      break;

    case "yahoo.com":
      url = "https://mail.yahoo.com/";
      break;

    case "icloud.com":
      url = "https://www.icloud.com/mail/";
      break;

    default:
      window.location.href = "mailto:";
      return;
  }
if (url) {
  window.open(url, "_blank");
} else {
  alert(
    "Please open your email application and check your inbox for the verification email."
  );
}
};
  
  return (
        <Box sx={{ p: 4, textAlign: "center" }}>
      <Typography variant="h5">
        Account created successfully
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Please check your email and click the verification link.
      </Typography>
      <Typography sx={{ mt: 2 }}>
  Verification email sent to:
</Typography>

<Typography fontWeight={600}>
  {email}
</Typography>

      <Button
        sx={{ mt: 2 }}
        variant="contained"
        onClick={ openMailbox }
      >
        Verify your email
      </Button>
      <Box>
      <Typography sx={{textDecolation: 'underline'}}>N.B</Typography>
      <Typography>If email not verified, related account will be null.</Typography>
      <Typography>And cannot be loged in</Typography>
      </Box>
      </Box>
  )
}

export default MailTo;