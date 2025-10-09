import React from 'react'
import { TVseries } from './TVseries'
import Grid from '@mui/material/Grid'
import { PageLayout } from '../components/PageLayout'
import { useRef } from 'react'
import TextField from '@mui/material/TextField'
import Box from '@mui/material/Box'
import { CiSearch } from "react-icons/ci";
import { useState } from 'react'
import Button from '@mui/material/Button'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import { useQuery } from 'react-query'
import { getSearchedData } from '../utils'


export const SearchPages = () => {
  const [txt, setTxt] = useState("")
  const [value, Setvalue] = useState(0)
  const {data, isError, isLoading} =useQuery({
    queryKey:["results", value==="0"?'movie':'tv'],
    queryFn:getSearchedData,
    enabled:!!txt
  })
  const inputRef = useRef()

  console.log(txt);
  console.log(value);
  data && console.log(data);

  const handleChange = (event, newValue) => {
    Setvalue(newValue)
  }
  
  
  
  return (
    <PageLayout title='SearchPages' >
      <Box>
        <TextField id='outline-basic' label="search" variant='outlined'
          sx={{ background: "white" }}
          inputRef={inputRef}
        />
        <Button onClick={()=>setTxt()}><CiSearch size={40} /></Button>

      </Box>

          <Tabs value={value} onChange={handleChange}>
            <Tab label="Movies"/>
            <Tab label="TVseries"/>
          </Tabs>
      <Grid>
        {'...adatok'}
      </Grid>

    </PageLayout>
  )
}

