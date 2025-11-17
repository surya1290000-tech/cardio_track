import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './Home.css'; // We'll create this CSS file

function Home() {
  return (
    <div className="home-layout">
      <nav className="sidebar">
        <h3>CardioTrack</h3>
        <ul>
          {/* Use NavLink for links - it adds an 'active' class automatically */}
          <li><NavLink to="/">Heart Monitoring</NavLink></li>
          <li><NavLink to="/alerts">Alert Status</NavLink></li>
          <li><NavLink to="/membership">Membership Details</NavLink></li>
          <li><NavLink to="/risk">Heart Health & Risk</NavLink></li>
          <li><NavLink to="/consult">Doctor Consultation</NavLink></li>
        </ul>
        <div className="sidebar-footer">
          <NavLink to="/login">Logout</NavLink>
        </div>
      </nav>
      
      <main className="main-content">
        {/* The <Outlet> is where the child routes will be rendered */}
        <Outlet />
      </main>
    </div>
  );
}

export default Home;