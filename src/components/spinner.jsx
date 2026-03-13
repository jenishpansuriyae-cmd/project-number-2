import React, { Component } from 'react';
import loading from './loading.gif'

const Spinner = () => { 
  
    return (
      <div style={{textAlign: "center"}}>
        <img src={loading} alt="loading" className='w-1 my-4'/>
      </div>
    )
  }


export default Spinner;