import React from "react";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";

const SkeletonForCommodities = () => {
   return (

                <Box
                  //key={item}
                  sx={{
                    minWidth: { xs: 70, md: 300 },
                    flexShrink: 0,
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      height: { xs: 100, md: 250 },
                      borderRadius: "16px",
                      overflow: "hidden",
                    }}
                  >
                    <Skeleton variant="rectangular" width="100%" height="100%" />
    
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 20,
                        left: 20,
                        width: "80%",
                      }}
                    >
                      <Skeleton width="60%" height={40} />
    
                      <Skeleton
                        variant="rounded"
                        width={120}
                        height={36}
                        sx={{ mt: 1 }}
                      />
                    </Box>
                  </Box>
                </Box>
    );
};

export default SkeletonForCommodities;