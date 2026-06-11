import Box from "@mui/material/Box"
import Skeleton from "@mui/material/Skeleton"
const SenderSkeleton = ({width}) => {

  return (
    <Box>
                <Skeleton
                  variant="rounded"
                  animation="wave"
                  width={width}
                    height={20}

                      sx={{ mb: 1, }} 
        />
    </Box>
  )
}

export default SenderSkeleton