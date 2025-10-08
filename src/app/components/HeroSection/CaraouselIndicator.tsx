import React from 'react'

function CaraouselIndicator({ filled =false }) {
  return (
    <div
        style={{
            width:".8rem",
            height:".8rem",
            borderRadius: '50%',
            border: '1px solid black',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
        }}
    >
        {filled &&(

            <div
                style={{
                    width:".6rem",
                    height:".6rem",
                    borderRadius: '50%',
                    backgroundColor: 'black',
                }}
            />
        )
        
        }
    </div>
  )
}

export default CaraouselIndicator