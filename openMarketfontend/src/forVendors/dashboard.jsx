import react from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import {Typography, Box, Grid} from '@mui/material';

const Dashboard = () => {
  const GridOverView = [
    {
      title: "Total Revenue",
      value: "200,000$",
      change: "+20.2% from last month"
    },
    {
      title: "Total Orders",
      value: "1,500",
      change: "+15.5% from last month"
    },
    {
      title: "Total Customers",
      value: "500",
      change: "+10.8% from last month"
    },
    {
      title: "Total Products",
      value: "300",
      change: "+5.3% from last month"
    },
    {
      title: "Total Profit",
      value: "50,000$",
      change: "+25.7% from last month"
    }
  ]
    return (
            <Grid container spacing={{md: 2, xs: 4}} sx={{ mt: 3 }}>
                {GridOverView.map((item, index) => (
                    <Grid key={index} sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Card sx={{ pb: 4, backgroundColor: 'rgb(13, 31, 26)', color: 'rgb(118, 185, 154)',
                      border: 0.525, borderColor: 'rgba(118, 185, 154, 0.135)', gap: 2, borderRadius: 2   }}>
                        <CardContent>
                            <Typography variant="h6" component="div">
                                {item.title}
                            </Typography>
                            <Typography variant="h6" component="div">
                                {item.value}
                            </Typography>
                            <Typography variant="body2" color='rgba(108, 175, 134, 0.5)'>
                                {item.change}
                            </Typography>
                        </CardContent>
                    </Card>
                    </Grid>
                ))}
            </Grid>
    )
}

export default Dashboard;