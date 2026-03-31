import React from 'react'
import { Link } from 'react-router-dom'
import { Box, Typography, Grid, Button } from '@mui/material'
import CategoryCard from './categoriesCard'
import commoditiesService from './services/commoditiesServices'
import { useParams } from 'react-router-dom'
import AddToCartButton from './cart/addToCart'
import Message from './messages/message'

const DisplayingCommodities = () => {
  const [commodities, setCommodities] = React.useState([])
  const [currentImageIndex, setCurrentImageIndex] = React.useState({})  
  const { categoryId } = useParams()
  
  const { commodityId } = useParams()

  React.useEffect(() => {
      const fetchCommodities = async () => {
        try {
          let data
            if (categoryId) {
              data = await commoditiesService.getCommoditiesByCategory(categoryId)
              console.log("Selected category:", categoryId)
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
    }, [categoryId])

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
    <Box>
      {/*<CategoryCard />*/}
      <Box sx={{ mt: 4 }}>
        <Typography variant='h3' sx={{ fontWeight: 'bold', fontSize: '12' }}> Featured products</Typography>
        <Typography>Handpicked products just for you</Typography>
      </Box>
      <Grid container spacing={{ md: 4, xs: 12 }} sx={{ mt: 3 }}>
          {commodities.map(commodity => {
          const images = commodity.images || []
          const currentIndex = currentImageIndex[commodity.id] || 0

        return (
          <Grid key={commodity.id} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ width: 300, border: '1px solid #ccc', borderRadius: 2, }}>
              {images.length > 0 && (
                <>
                <Box component="img"
                  src={images[currentIndex]}
                    alt={commodity.title}
                    sx={{ width: '100%', height: 'auto', borderRadius: 2 }}
                />
                </>
              )}
                {images.length > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between',   }}>
                  <Button onClick={() => handlePrev(commodity.id, images.length)}>Prev</Button>
                  <Button onClick={() => handleNext(commodity.id, images.length)}>Next</Button>
                </Box>
              )}
              <Typography variant="h6">{commodity.title}</Typography>
              <Typography variant="subtitle1" color="primary">${commodity.unitPrice}</Typography>
              <Typography variant="body2" sx={{border: 1, borderColor: "red"}}> {commodity.categoryId?.name}</Typography>
              <Typography variant="body1">{commodity.description}</Typography>
              <Typography variant="subtitle1" color="primary">${commodity.unityPrice}</Typography>
              <Typography variant="body2">{commodity.stock} in stock</Typography>
              <Typography variant="body2">Vendor: {commodity.vendor}</Typography>


              <Box sx={{ display: 'Flex', gap: 2}}>
                <AddToCartButton commodityId={commodity.id} price={commodity.price} />
                <Link to={`/chat/${commodity.id}`}>
                  <Button variant="contained"
                  sx={{whiteSpace: 'nowrap', backgroundColor: "black", color: "white", 
      fontWeight: "bold", "&:hover": { backgroundColor: "rgb(230, 200, 228)" }}}>Contact Seller</Button></Link>
              </Box>
            </Box>
          </Grid>
        )
      })}
      </Grid>
    </Box>
    )
}

export default DisplayingCommodities