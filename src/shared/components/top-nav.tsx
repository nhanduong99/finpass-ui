import React from 'react';
import { Link } from 'react-router-dom';

function TopNav() {
  return (
    <div className="App">
      <nav>
        <ul className="menu">
          <li>
            <Link to="/">My Queue</Link>
          </li>
          <li className="menu-item">
            <Link to="/patient">Patient</Link>
          </li>
          <li className="menu-item">
            <Link to="/client">Client</Link>
          </li>
          <li className="menu-item">
            <Link to="/card">Card View</Link>
          </li>
          <li className="menu-item">
            <Link to="/playground">Data</Link>
          </li>
          <li className="menu-item">
            <Link to="/pageLayouts/1">Page Layout 1</Link>
          </li>
          <li className="menu-item">
            <Link to="/pageLayouts/2">2</Link>
          </li>
          <li className="menu-item">
            <Link to="/pageLayouts/3">3</Link>
          </li>
          <li className="menu-item">
            <Link to="/pageLayouts/4">4</Link>
          </li>
          <li className="menu-item">
            <Link to="/pageLayouts/5">5</Link>
          </li>
          <li className="menu-item">
            <Link to="/pageLayouts/6">6</Link>
          </li>
          <li className="menu-item">
            <Link to="/pageLayouts/7">7</Link>
          </li>
          <li className="menu-item">
            <Link to="/components">Component Examples</Link>
          </li>
          <li className="menu-item">
            <Link to="/form">Form/Formik</Link>
          </li>
          <li className="menu-item">
            <Link to="/sample">Sample</Link>
          </li>
        </ul>
      </nav>
  </div>
  );
}

export default TopNav;