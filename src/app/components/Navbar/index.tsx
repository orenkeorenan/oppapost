import Link from 'next/link'
import React from 'react'

function Navbar() {
  return (
    <nav
        style={{
            height:"4rem",
            display: 'flex',
            alignItems: 'center',
        }}
    >
        <div
            style={{flex: 1}}
        />
        <div>
            <Link href="/">
                <img 
                    src="/LogoTrans.png"
                    alt='oppapost logo'
                    height={50}
                />
            </Link>
        </div>
        <div
            style={{
                flex:1,
                display: 'flex',
                gap: '2rem',
                justifyContent: 'flex-end',
                paddingRight: '1rem',
            }}
        >
            <ul
                style={{
                    display: 'flex',
                    gap:"2rem",
                    listStyle: 'none',
                }}
            >
                <Link href="/pricing" style={{textDecoration: 'none', color: 'black'}}>
                    <li>Pricing</li>
                </Link>
                <Link href="/faqs" style={{textDecoration: 'none', color: 'black'}}>
                    <li>FaQs</li>
                </Link>
            </ul>
            <div
                style={{
                    display: 'flex',
                    gap: '1rem',
                }}
            >
                <div>Sign Up</div>
                <div>Login</div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar