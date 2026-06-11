import React from "react";
import orderServices from "../services/ordersService";
import { VendorAuthContext } from "../context/vendorAuthContext";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import InsightsIcon from "@mui/icons-material/Insights";
import SaveAltIcon from "@mui/icons-material/SaveAlt";
import CurrencyFrancIcon from "@mui/icons-material/CurrencyFranc";
import Divider from "@mui/material/Divider";

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const box = {
  boxShadow: 4,
  borderRadius: 1,
  p: 2,
  pb: 5,
  color: "rgb(200, 250, 200)",
};

const titleWithIcon = {
  display: "flex",
  flexDirection: "row",
  gap: 2,
  alignItems: "center",
};

const icon = {
  background: "linear-gradient(to right, rgb(10, 31, 4), rgb(0, 20, 15))",
  p: 1,
  fontSize: 12,
  borderRadius: 1,
};

const amount = {
  fontSize: 20,
  fontWeight: 600,
  color: "rgb(250, 250, 250)",
};

const title = {
  fontSize: 15,
  display: "flex",
  alignContent: "center",
  textAlign: "center",
};

const Wallet = () => {
  const { vendor } = React.useContext(VendorAuthContext);
  const [walletData, setWalletData] = React.useState(null);

  React.useEffect(() => {
    const fetchWallet = async () => {
      try {
        const response = await orderServices.getWallet(vendor.id);
        setWalletData(response.data);
        //console.log("Transaction:", response)
      } catch (err) {
        console.error("Error fetching wallet data", err);
        if (err.response) {
          console.error("API error response:", err.response.data);
          console.error("API error status:", err.response.status);
          console.error("API error headers:", err.response.headers);
          console.error("API error config:", err.response.config);
        }
      }
    };

    if (vendor?.id) fetchWallet();
  }, [vendor]);

  return (
    <Box sx={{ p: 3, background: "rgba(48, 251, 151, 0.1)", minHeight: "100vh" }}>
      <Typography variant="h4">Wallet</Typography>
      {walletData ? (
        <Box>
          <Box
            component="div"
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              gap: 2,
              mt: 2,
            }}
          >
            <Box sx={box}>
              <Box sx={titleWithIcon}>
                <Typography sx={title}>Balance</Typography>
                <Typography variant="" sx={icon}>
                  <CurrencyFrancIcon />
                </Typography>
              </Box>
              <Divider color="white" sx={{ my: 1 }} />
              <Typography sx={amount}>
                {" "}
                rwf {walletData?.balance.toFixed(2)}
              </Typography>
              <Typography sx={{ fontSize: 12 }}>
                <InsightsIcon /> +15.5% from last month
              </Typography>
            </Box>
            <Box sx={box}>
              <Box sx={titleWithIcon}>
                <Typography sx={title}>Total Earned</Typography>
                <Box sx={icon}>
                  <InsightsIcon />
                </Box>
              </Box>
              <Divider color="white" sx={{ my: 1 }} />
              <Typography sx={amount}>
                {" "}
                rwf 6 778 986{/*{walletData?.totalEarned.toFixed(2)}*/}
              </Typography>
              <Typography sx={{ fontSize: 12 }}> 144 transaction</Typography>
            </Box>
            <Box sx={box}>
              <Box sx={titleWithIcon}>
                <Typography sx={title}>Total Withdrawn</Typography>
                <Box sx={icon}>
                  <SaveAltIcon />
                </Box>
              </Box>
              <Divider color="white" sx={{ my: 1 }} />
              <Typography sx={amount}>
                {" "}
                rwf 785 463{/*{walletData?.totalWithdrawn.toFixed(2)}*/}
              </Typography>
              <Typography sx={{ fontSize: 12 }}>
                {" "}
                Last withdraw: 1 May
              </Typography>
            </Box>
            <Box sx={box}>
              <Box sx={titleWithIcon}>
                <Typography sx={title}>Pending Amount</Typography>
                <Box sx={icon}>
                  <AccessTimeIcon />
                </Box>
              </Box>
              <Divider color="white" sx={{ my: 1 }} />
              <Typography sx={amount}>
                {" "}
                rwf 4 644 624 567{/*{walletData?.pendingAmount.toFixed(2)}*/}
              </Typography>
              <Typography sx={{ fontSize: 12 }}> 12 pending orders</Typography>
            </Box>
            <Box sx={box}>
              <Typography sx={title}>Available for Withdrawal</Typography>

              <Divider color="white" sx={{ my: 1 }} />
              <Typography sx={amount}>
                {" "}
                rwf 5 341 324 789
                {/*{walletData?.availableForWithdrawal.toFixed(2)}*/}
              </Typography>
            </Box>
          </Box>
          <Typography variant="h5" mt={2}>
            Transactions History
          </Typography>
          <TableContainer component={Paper}   sx={{
    background: "rgba(48, 251, 151, 0)",
    color: "white",
  }}
>
  <Table
    sx={{
      "& .MuiTableCell-root": {
        color: "white", // all table text
        borderBottom: "1px solid rgba(255,255,255,0.2)",
      },
    }}
  >
    <TableHead
      sx={{
        background: "rgba(48, 251, 151, 0.3)",
        "& .MuiTableCell-root": {
          fontWeight: "bold",
          color: "white",
        },
      }}
    >
                <TableRow>
                  <TableCell>
                    Index
                  </TableCell>
                  <TableCell>Transaction ID</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Vendor Amount</TableCell>
                  <TableCell>Platform Fee</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {walletData?.transactions?.map((tx, index) => {
            console.log(tx)
            return (
              <TableRow
                key={tx._id}
                //mt={1}
                //p={2}
                //border="1px solid rgba(48, 251, 151, 0.3)"
                //borderRadius="8px"
              >
              <TableCell>{index + 1}.</TableCell>
                <TableCell>{tx._id}</TableCell>
                <TableCell>{new Date(tx.date).toLocaleString()}</TableCell>
                <TableCell>{tx.type}</TableCell>
                <TableCell>{tx.amount?.toFixed(2)}</TableCell>
                <TableCell>{(tx.meta?.amountToCredit ?? 0).toFixed(2)}</TableCell>
                <TableCell>{(tx.meta?.platformFee ?? 0).toFixed(2)}</TableCell>
                <TableCell>{tx.status}</TableCell>
              </TableRow>
            );
          })}
              </TableBody>
            </Table>
          </TableContainer>
          
        </Box>
      ) : (
        <Typography>Loading wallet data...</Typography>
      )}
    </Box>
  );
};

export default Wallet;
