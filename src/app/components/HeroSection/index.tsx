import React from 'react'
import Caraousell from './Caraousell'

function HeroSection() {
  return (
    <div
        style={{
            display: 'flex',
            gap : '2rem',
            justifyContent: 'center',
            alignItems: 'center',
        }}
    >
        <h1
            style={{
                maxWidth: '20rem',
            }}
        >
            Shipping from korea to the world
        </h1>
        <Caraousell/>
  </div>
  )
}

export default HeroSection