import react from 'react';
import { Link } from 'react-router-dom';
import { Box } from '@mui/material';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useContext } from "react";
import { VendorAuthContext } from "../context/vendorAuthContext";
import commoditiesService from "../services/commoditiesServices";

const CommoditiesList = () => {

  const [commodities, setCommodities] = react.useState([]);
  const { vendor } = useContext(VendorAuthContext);

  react.useEffect(() => {

    const fetchCommodities = async () => {
      try {
        const data = await commoditiesService.getCommoditiesByVendor(vendor.id);
        setCommodities(data);
      } catch (error) {
        console.error("Error fetching commodities:", error);
      }
    };

    if (vendor?.id) {
      fetchCommodities();
    }

  }, [vendor]);

  return (
    <Box >
      <Link to="/become-seller/add-commodity"
      style={{ textDecoration: 'none', color: 'rgb(118, 185, 154)' }}>Add New Commodity</Link>
      <TableContainer component={Paper}>
        <Table>

          <TableHead sx={{ backgroundColor: 'rgb(31, 45, 47)', color: 'rgb(223, 248, 234)', p: 3,}}>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Category</TableCell>
            </TableRow>
          </TableHead>

          <TableBody sx={{backgroundColor: 'rgb(21, 45, 37)', color: 'rgb(197, 231, 212)'}}>
            {commodities.map((commodity) => (
              <TableRow key={commodity.id}>
                <TableCell>
                  <Box component="img"
                    src={commodity.image}
                    alt={commodity.name}
                    sx={{ width: 50, height: "auto" }}
                  />
                </TableCell>

                <TableCell>{commodity.name}</TableCell>
                <TableCell sx={{ }}>{commodity.description}</TableCell>
                <TableCell>${commodity.price}</TableCell>
                <TableCell>{commodity.category}</TableCell>

              </TableRow>
            ))}
          </TableBody>

        </Table>
      </TableContainer>
      
      <Link to="/become-seller/add-commodity"
      style={{ textDecoration: 'none', color: 'rgb(118, 185, 154)' }}>Add New Product</Link>
    </Box>
  );
};

export default CommoditiesList;
