import React from 'react'

const Home = () => {
  return (
    <>
        <header className="navbar">
            <div className="logo">My Website</div>
            <nav>
                <Link to="/home">Home</Link>
            </nav>
        </header>
    </>
  )
}

export default Home