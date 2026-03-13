import React, { Component } from 'react'
import { Link } from 'react-router-dom'
// import PropTypes from 'prop-types'

const Navbar = () => {
        return (
        <nav className="navbar navbar-expand-lg bg-dark text-white fixed-top">
  <div className="container-fluid">
    <Link className="navbar-brand text-white" to="/">NewsMonkey</Link>
    <button className="navbar-toggler " type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon bg-white" style={{paddingleft:10}}></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active text-white" aria-current="page" to="/home">home</Link>
        </li>
         <li><Link className="nav-link text-white" to="/business">business</Link></li>  
          <li><Link className="nav-link text-white" to="/entertainment">entertainment</Link></li>
          <li><Link className="nav-link text-white" to="/general">general</Link></li>
          <li><Link className="nav-link text-white" to="/health">health</Link></li>
          <li><Link className="nav-link text-white" to="/science">science</Link></li>
          <li><Link className="nav-link text-white" to="/sports">sports</Link></li>
          <li><Link className="nav-link text-white" to="/technology">technology</Link></li>
        
      </ul>
     
    </div>
  </div>
</nav>
      
    )
  }


export default Navbar
