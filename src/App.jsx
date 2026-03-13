// import { useState } from 'react';
// import reactLogo from './assets/react.svg';
// import viteLogo from '/vite.svg';
import './App.css';
import Navbar from './components/Navbar';
import React, { useState } from 'react';
import News from './components/News.jsx';
import { Routes, Route, Link } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";
const App = () => {
  const pageSize = 5;
  const apiKey = import.meta.env.VITE_NEWS_API;
  const [progress, setProgress] = useState(0); 
    return (
      <> 
      <BrowserRouter>
        <Navbar/>
          <LoadingBar color="#f11946" progress={progress} height={2}/>
          <Routes>
            <Route path="/home" element={<News setProgress={setProgress} apiKey={apiKey} country="us" key="home"  pageSize={pageSize} category="general"/>}/>
            <Route path="/general" element={<News setProgress={setProgress} apiKey={apiKey} country="us" key="general"  pageSize={pageSize} category="general"/>}/>
            <Route path="/Business" element={<News setProgress={setProgress} apiKey={apiKey} country="us" key="business"  pageSize={pageSize} category="business"/>}/>
            <Route path="/entertainment"element={<News setProgress={setProgress} apiKey={apiKey} country="us" key="entertainment" pageSize={pageSize} category="entertainment"/>}/>
            {/* <Route path="/genaral"element={<News setProgress={setProgress} country="us" key="genaral"  pageSize={page.Size} category="genaral"/>}/> */}
            <Route path="/health"element={<News setProgress={setProgress} apiKey={apiKey} country="us"  key="health" pageSize={pageSize} category="health"/>}/>
            <Route path="/science"element={<News setProgress={setProgress} apiKey={apiKey} country="us" key="science" pageSize={pageSize} category="science"/>}/>
            <Route path="/sports"element={<News setProgress={setProgress} apiKey={apiKey} country="us" key="sports"  pageSize={pageSize} category="sports"/>}/>
            <Route path="/technology"element={<News setProgress={setProgress} apiKey={apiKey} country="us" key="technology"  pageSize={pageSize} category="technology"/>}/>
          </Routes>
      </BrowserRouter>
      </>
    )
  }

export default App