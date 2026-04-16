import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import { Box, Typography, Grid, Button } from '@mui/material'
import commoditiesService from './services/commoditiesServices'
import { useParams } from 'react-router-dom'
import AddToCartButton from './cart/addToCart'
import MakeWishList from './wishList/makeWishList';

export const addToCartContactDetailStyle = {
  whiteSpace: 'nowrap',
  backgroundColor: "black",
  color: "white",
  fontSize: "clamp(6px, 2vw, 10px)",
  px: 1,
  fontWeight: "bold", "&:hover": { backgroundColor: "rgb(175, 49, 167)" }
}

const DisplayingCommodities = () => {
  const [commodities, setCommodities] = React.useState([])
  const [currentImageIndex, setCurrentImageIndex] = React.useState({})

  const { categoryId } = useParams()
  const { commodityId } = useParams()

  const location = useLocation()

  const queryParams = new URLSearchParams(location.search)
  const search = queryParams.get("search")

  React.useEffect(() => {
      const fetchCommodities = async () => {
        try {
          let data
            if(search){
              data= await commoditiesService.searchCommodities(search)
              console.log("Search param:", search)
console.log("Commodities:", commodities)
            } else if (categoryId) {
              data = await commoditiesService.getCommoditiesByCategory(categoryId)
            } else {
              data = await commoditiesService.getCommodities()
            }
          setCommodities(data)

            const initialIndexes = {}
              data.forEach(c => { initialIndexes[c.id] = 0 })
              setCurrentImageIndex(initialIndexes)
            } catch (error) {
              console.error('Error fetching commodities:', error)
            }
        }
        fetchCommodities()
    }, [categoryId, search])



  const handlePrev = (id, length) => {
    setCurrentImageIndex(prev => ({
      ...prev,
        [id]: prev[id] === 0 ? length - 1 : prev[id] - 1
      }))
    }

  const handleNext = (id, length) => {
    setCurrentImageIndex(prev => ({
      ...prev,
        [id]: prev[id] === length - 1 ? 0 : prev[id] + 1
      }))
    }

  return (
      <Grid container  spacing={4}  sx={{ mt: 1, pl: 1, pr: 1, width: '100%',}}>
          {commodities.map(commodity => {
          const images = commodity.images || []
          const currentIndex = currentImageIndex[commodity.id] || 0

        return (
          
          <Grid key={commodity.id} size={{ lg:4 , md: 6, xs: 12}} >
            <Link to={`/commodity/${commodity.id}`} style={{textDecoration: 'none', color: 'black'}}>
            <Box  sx={{   borderRadius: 3, boxShadow: 3,
                bgcolor: 'background.paper', transition: '0.3s',
                '&:hover': { boxShadow: 6, transform: 'translateY(-2px)',  }
              }}
            >
              <Box sx={{}}>
                <MakeWishList commodityId={commodity.id} vendorId={commodity.vendor.id}/>
              {images.length > 0 && (
                <>
                <Box component="img"
                  src={images[currentIndex]}
                  alt={commodity.title}
                  sx={{  width: '100%', height: 200, objectFit: 'cover', borderRadius: 2, }}
                />
                </>
              )}
              </Box>
                {images.length > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between', backgroundColor: 'rgba(100, 100, 100, 0.4)',
                  fontSize: 10, p: 0.5, borderRadius: '0 0 8px 8px'
                  }}>
                  <Button onClick={() => handlePrev(commodity.id, images.length)}>Prev</Button>
                  <Button onClick={() => handleNext(commodity.id, images.length)}>Next</Button>
                </Box>
              )}


              <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, }}>
              <Typography sx={{fontSize: 12, flexWrap: 'nowrap'}}>{commodity.title}</Typography>
              </Box>

              <Typography
                sx={{fontSize: 11, color: 'primary', textAlign: 'center'}}>{commodity.description}</Typography>

              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', }}>
                {commodity.discountedPrice? (
                <>
                <Typography variant="body2" color="textSecondary" sx={{textDecoration: "line-through",}}>
                  ${commodity.unitPrice.toFixed(2)}
                </Typography>
                <Typography variant="body1" color="error">
                  ${commodity.discountedPrice.toFixed(2)}
                </Typography>
                </> ) : (
                  <Typography variant="subtitle1" color="red"
              sx={{background: 'linear-gradient(to right, rgba(100, 100, 150, 0.2), rgba(40, 50, 50, 0.2))',
                pl: 2, pr: 2, border: 1, borderColor: 'divider', borderRadius: 1}}>
                ${commodity.unitPrice || 'Not specified'}</Typography>
                )}
              </Box>

              <Box sx={{ display: 'Flex', gap: 2, justifyContent: 'space-between', maxWidth: '100%', pb: 2, pr: 2, pl: 2 }}>
                <AddToCartButton commodityId={commodity.id} price={commodity.unitPrice} />
                <Link to={`/chat/${commodity.id}`}>
                  <Button variant="contained" sx={addToCartContactDetailStyle}>Contact Seller</Button>
                </Link>
              </Box>
            </Box>
          </Link>
          </Grid>
        )
      })}
      </Grid>
    )
}

export default DisplayingCommodities