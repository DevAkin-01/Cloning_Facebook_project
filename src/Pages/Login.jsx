import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import { AppContext } from '../Context/AppContext';
import '../Components/Css/Login.css';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const { dispatch } = useContext(AppContext);
  const navigate = useNavigate(); 

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (email === "azeeztoheeb616@gmail.com" && password === "12345") {
      const userData = { name: "Toheeb", profilePic: "image.png" };

      dispatch({ 
        type: 'LOGIN_SUCCESS', 
        payload: userData 
      });
      
      navigate('/home'); 
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="main">
      <div className="top">
        <h1 className="logo">facebook</h1>
      </div>
      
      <div className="center">
        <div className="box">
          <form onSubmit={handleLogin}>
            <input 
              className="inp" 
              type="text" 
              placeholder="Email address or phone number" 
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input 
              className="inp" 
              type="password" 
              placeholder="Password" 
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="blue-btn">Log In</button>
            
            <div className="link">Forgotten password?</div>
            <div className="line"></div>
            <button type="button" className="green-btn">Create new account</button>
          </form>
        </div>
        <p className="bottom-text">
          <b>Create a Page</b> for a celebrity, brand or business.
        </p>
      </div>
    </div>
  );
}

export default Login;