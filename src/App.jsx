import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from "./Context/AppContext";
import Header from "./Components/Header";
import Login from "./Pages/Login";
import LandingPage from "./Pages/LandingPage";
import Watch from "./Pages/Watch";
import Marketplace from "./Pages/Marketplace";
import Groups from "./Pages/Groups";
import Gaming from "./Pages/Gaming";
import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          
          <Route
            path="/*"
            element={
              <>
                <Header />
                <Routes>
                  <Route path="/home" element={<LandingPage />} />
                  <Route path="/watch" element={<Watch />} />
                  <Route path="/marketplace" element={<Marketplace />} />
                  <Route path="/groups" element={<Groups />} />
                  <Route path="/gaming" element={<Gaming />} />
                  <Route path="*" element={<Navigate to="/home" />} />
                </Routes>
              </>
            }
          />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;