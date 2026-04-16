import HotDeals from './HotDeals'
import DisplayingCommodities from './displayingCommodities'
import { Box, Typography} from '@mui/material'

const DisplayingCommoditiesWithHotDeals = () => {
  return (
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between' }}>
      <Box >
      <Box sx={{ mt: 1 }}>
        <Typography variant='h3'
          sx={{ fontWeight: 'bold', fontSize: '12' }}> Featured products</Typography>
        <Typography>Handpicked products just for you</Typography>
      </Box>
      <DisplayingCommodities />
      </Box>
      < HotDeals />
      </Box>
  )
}
 export default DisplayingCommoditiesWithHotDeals