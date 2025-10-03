import React from 'react'
import { MyBottomNav } from './MyBottomNav'
import { Outlet } from 'react-router'

export const MyLayout = () => {
  return (
    <div>
        <Outlet/>
        <MyBottomNav/>
    </div>
  )
}

