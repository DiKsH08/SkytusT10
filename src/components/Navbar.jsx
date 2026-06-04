import React from 'react'

export default function Navbar() {
  return (
    <nav className="bmw-nav">
      <div
        className="brand"
        style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
      >
        <img
          src="https://imgs.search.brave.com/VyDlZWdwblofHtfe2NM6bYxyvABOP94dST1RS-MNbo0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjAv/NTAwLzgwNi9zbWFs/bC9ibXctYnJhbmQt/bG9nby1jYXItc3lt/Ym9sLWRlc2lnbi1n/ZXJtYW55LWF1dG9t/b2JpbGUtaWxsdXN0/cmF0aW9uLXdpdGgt/YmxhY2stYmFja2dy/b3VuZC1mcmVlLXZl/Y3Rvci5qcGc"
          className="logo"
          alt="BMW logo"
          style={{
            width: '48px',
            height: '48px',
            objectFit: 'contain',
            mixBlendMode: 'screen'
          }}
        />
        <span
          className="brand-text"
          style={{
            fontSize: '22px',
            fontWeight: 700,
            color: 'white',
            letterSpacing: '4px'
          }}
        >
          BMW
        </span>
      </div>
      <ul className="nav-links">
        <li><a href="#models">Models</a></li>
        <li><a href="#about">About</a></li>
      </ul>
    </nav>
  )
}
