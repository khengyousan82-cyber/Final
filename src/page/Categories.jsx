import React from 'react'
import Computerscience from './Computerscience'
import Khmer from './Khmer'
import Physics from './physics'
import Chemistry from './chemistry'
import Math from './Math'
import Footer from './Footer'

function Categories() {
  return (
    <div>
      <h1 className='text-center text-red-600 pt-6 text-7xl'>Categories</h1>
      <Computerscience/>
      <Khmer/>
      <Physics/>
      <Math/>
      <Chemistry/>
    </div>
  )
}

export default Categories