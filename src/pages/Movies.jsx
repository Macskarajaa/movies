import React from 'react'
import { PageLayout } from '../components/PageLayout'
import Grid from '@mui/material/Grid'
import { useQueries, useQuery } from 'react-query'
import { getData } from '../utils'
import { MyCard } from '../components/MyCard'
import { useState } from 'react'

export const Movies = () => {
  const {data, isLoading, isError } = useQuery({queryKey:['moviesdata', 'movie'],queryFn:getData})
  const [page,setPage] = React.useState(1)
  const [selectedGenres, setSelectedGenres] = useState()

  data && console.log(data);
  
  return (
    <PageLayout title='Movies'  selectedGenres={selectedGenres}>
      <Grid container spacing={2} >
        {data && data.results.map(obj=>
         <MyCard key={obj.id} {...obj}></MyCard>)}
      </Grid>
    </PageLayout>
  )
}

