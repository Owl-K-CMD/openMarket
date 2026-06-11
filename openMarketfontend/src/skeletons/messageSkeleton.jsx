import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

const MessageSkeleton = ({item}) => {
  
  return (       
        
          <Box
            sx={{
              display: "flex",
              justifyContent: item % 2 === 0 ? "flex-start" : "flex-end",
              mb: 1,
            }}
          >
            <Box
              sx={{
                backgroundColor: item % 2 === 0 ? "rgba(200,250,200,0.2)" : "rgba(200,250,250,0.2)",
                borderRadius: item % 2 === 0 ? "16px 16px 16px 0" : "16px 16px 0 16px",
                maxWidth: "70%",
                p: 1,
              }}
            >
              <Skeleton width={60} height={20} />
              <Skeleton width={220} height={24} />
              <Skeleton width={160} height={24} />
              <Skeleton width={50} height={16} />
            </Box>
          </Box>

  )}

  export default MessageSkeleton;