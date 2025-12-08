import React from 'react'
import DashboardCards from '../components/DashBoardCards'
import Charts from '../components/Charts'
import DashBoradBottomCard from '../components/DashBoradBottomCard'

const DashBoardPage = () => {
  return (
    <div className=''>
      <h1 className='text-gray-950 text-3xl font-semibold '>Dashboard Overview</h1>
      <span className='text-gray-500 text-lg'>Welcome back! Here's what's happening today.</span>
      <DashboardCards />
      <Charts />
      <DashBoradBottomCard />
    </div>
  )
}

export default DashBoardPage
