import react from 'react';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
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
  const [cursor, setCursor] = react.useState(null);
  const [hasMore, setHasMore] = react.useState(true);
  const { vendor } = useContext(VendorAuthContext);

  react.useEffect(() => {

    const fetchCommodities = async () => {
      try {
        const data = await commoditiesService.getCommoditiesByVendor(vendor.id, cursor);
        
        const newItems =
        data.items || data;

      setCommodities(prev => {
        const existingIds = new Set(
          prev.map(item => item.id)
        );

        const filteredItems =
          newItems.filter(
            item => !existingIds.has(item.id)
          );

        return [
          ...prev,
          ...filteredItems
        ];
      });

        setCursor(data.nextCursor);
        setHasMore(data.hasMore)
    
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
              <TableCell>Price </TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody sx={{backgroundColor: 'rgb(21, 45, 37)', color: 'rgb(197, 231, 212)'}}>
            {Array.isArray(commodities) && commodities.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No commodities found. Please add some commodities.
                </TableCell>
              </TableRow>
            ) : (
            <>
            {Array.isArray(commodities) && commodities.map((commodity) => (
              <TableRow key={commodity._id}>
                <TableCell>
                  <Box component="img"
                    src={commodity.image}
                    alt={commodity.name}
                    sx={{ width: 50, height: "auto" }}
                  />
                </TableCell>

                <TableCell>{commodity.title}</TableCell>
                <TableCell sx={{ }}>{commodity.description}</TableCell>
                <TableCell>${commodity.unityPrice}</TableCell>
                <TableCell>{commodity.category}</TableCell>
                <TableCell sx={{gap: 2}}>
                  <Link to={`/become-seller/edit-commodity/${commodity.id}`}
                    style={{ textDecoration: 'none', color: 'rgb(118, 185, 154)' }}>Edit</Link>
                <Link to={`/become-seller/make-discount/${commodity.id}`}
                    style={{ textDecoration: 'none', color: 'rgb(118, 185, 154)' }}>Add Discount</Link>
                </TableCell>

              </TableRow>
            ))}
            </>
            )}
          </TableBody>

        </Table>
      </TableContainer>
      
      <Link to="/become-seller/add-commodity"
      style={{ textDecoration: 'none', color: 'rgb(118, 185, 154)' }}>Add New Product</Link>
    </Box>
    
  )
}

export default CommoditiesList;
