import React from 'react'
import { img_300 } from '../utils'
import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import CardActions from '@mui/material/CardActions'
import Button from '@mui/material/Button'

export const MyCard = ({backdrop_path, original_title, release_date}) => {
  return (
     <Card sx={{
      width: 345,
      borderRadius:'5px',

       }}>
      <CardMedia
        sx={{ height: 140 }}
        image={img_300+backdrop_path}
        title="green iguana"
      />
      <CardContent style={{backgroundColor:"grey"}}>
        <Typography gutterBottom variant="h5" component="div" style={{}}>
          {original_title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {release_date}
        </Typography>
      </CardContent>
       
    </Card>
  )
}


