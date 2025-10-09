import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import React from 'react'
//import {ContentPagination} from './ContentPagination'

export const PageLayout = ({ title, children }) => {
  return (
    <Container maxWidth={false} sx={{
      background: "linear-gradient(to right, #a78bfa,  #5b21b6)", color: "black", minHeight: "100vh"
    }}>
      <Typography variant='h4' sx={{
        textTransform: 'uppercase', fontWeight: "bold", letterSpacing: 2, textAlign: "center", background: "linear-gradient(to right,#fcd34d ,#c4b5fd)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
      }}>{title}</Typography>

      <Box>{children}</Box>
      {/*Oldallapozó */}
      <Box display="flex" justifyContent='center' sx={{paddingBottom:'60px'}}>
        {/*<ContentPagination page={page} setPage={setPage} />*/}
      </Box>
    </Container>
  )
}

