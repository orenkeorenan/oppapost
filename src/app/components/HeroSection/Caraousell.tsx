import React from 'react'
import CaraouselIndicator from './CaraouselIndicator'

function Caraousell() {
  return (
    <div
        style={{
            border: '1px solid black',
            width: '15rem',
            height: '10rem',
            display: 'flex', 
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
        }}
    >
        Image Here
        <div
            style={{
                position: 'absolute',
                bottom:'0',
                height:"1.5rem",
                display: 'flex',
                alignItems: 'center',
                justifyContent:'space-around',
                gap: '.5rem',
            }}
        >
            
            <CaraouselIndicator filled/>
            <CaraouselIndicator/>
            <CaraouselIndicator/>
            <CaraouselIndicator/>

        </div>
        
    </div>
  )
}

export default Caraousell