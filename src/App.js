import logo from './logo.svg';
import './App.css';
import Create from './Components/Create';
import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Read from './Components/Read';
import Update from './Components/Update';


function App() {

  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        
          <Route exact path="/" element={<Create />}> </Route>
          <Route exact path="/read" element={<Read />}> </Route>
          <Route exact path="/Update" element={<Update />}> </Route>

       
      </Routes>
      
      </BrowserRouter>
      
    </div>
  );
}

export default App;
