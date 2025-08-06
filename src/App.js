import React from 'react';
import './App.css';

import Navbar from './Navbar';
import { Routes,Route } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
// import FirstService from './components/FirstService';
// import SecondService from './components/SecondService';
import Card from './components/Card';

import Errorpage from './components/ErrorPage'
import Users from './components/Users';
import UserDetails from './components/UserDetails';
import Success from './components/Success';


function App() {
  return (
    <div className="content">
        <h1>Welcome to My Website</h1>
        
      
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
       
        <Route path="/User/:id" element={<UserDetails />} />
        <Route path="/User" element={<Users/>}/>
        <Route path="/*" element={<Errorpage/>}/>

        <Route path="/Services" element={<Services/>}>
     
        {/* <Route index element={<FirstService/>}/>

 <Route path="First" element={<FirstService/>}/>
        <Route path="Second" element={<SecondService/>}/> */}
        



        </Route>
          <Route path="/Success" element={<Success/>}/>


      </Routes>
      
     
    </div>
    </div>
  );
}

export default App;