import React from 'react'

function CardLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <div
        style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "2rem",
            justifyContent: "center",
            alignItems: "flex-start",
            maxWidth: "60rem",  // optional: limit container width
            margin: "0 auto",    // center horizontally
            padding: "0 1rem",
        }}
    >
        {children}
    </div>
  )
}

export default CardLayout