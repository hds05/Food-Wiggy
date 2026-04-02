import React from 'react'
import RestaurantCard from './RestaurantCard'

function Body() {
  return (
    <div className='m-4'>
        <h1 className='text-2xl font-bold'>Restaurant near me</h1>
        <RestaurantCard />
    </div>
  )
}

export default Body