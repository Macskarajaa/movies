import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router';
import Box from '@mui/material/Box'
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import BottomNavigation from '@mui/material/BottomNavigation';
import { MdMovie } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { MdOutlineTv } from "react-icons/md";



export const MyBottomNav = () => {
    const[value, Setvalue] = React.useState(0)
    const navigate=useNavigate()

    const handleChange=(event,newValue)=>{
        setValue(newValue)
        console.log(newValue);

        if(newValue==0) navigate('/')
        if(newValue==1) navigate('/tvseries')
        if(newValue==2) navigate('/tvseries')
        
    }
    return (
        <Box sx={{ width: 500, position:"fixed",bottom:0}}>
            <BottomNavigation
                showLabels
                value={value}
                onChange={handleChange}
                
            >
                <BottomNavigationAction label="Movies" icon={<MdMovie/>} />
                <BottomNavigationAction label="TVseries" icon={<FaSearch />} />
                <BottomNavigationAction label="Search" icon={<MdOutlineTv />} />
            </BottomNavigation>
        </Box>
    )
}

