// src/components/common/Navbar.js

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";

function Navbar() {
  const navigate = useNavigate();
  const isAuth = authService.isAuthenticated();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-4">
      <Link className="navbar-brand" to="/">MonApp</Link>
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link className="nav-link" to="/">Accueil</Link>
        </li>
        {isAuth && (
          <li className="nav-item">
            <Link className="nav-link" to="/services">Services</Link>
          </li>
        )}
        {!isAuth && (
          <>
            <li className="nav-item">
              <Link className="nav-link" to="/login">Connexion</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/register">Inscription</Link>
            </li>
          </>
        )}
        {isAuth && (
          <li className="nav-item">
            <button className="btn btn-link nav-link" onClick={handleLogout}>
              Déconnexion
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
