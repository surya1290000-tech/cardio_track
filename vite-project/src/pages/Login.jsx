import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css'; // We'll create this CSS file

function Login() {
  const navigate = useNavigate();

  // This function will run when the user clicks the login button
  const handleLogin = () => {
    // In a real app, you'd check credentials here
    console.log("User logged in");
    
    // After logging in, send the user to the main page
    navigate('/');
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Heart Monitor Login</h2>
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;