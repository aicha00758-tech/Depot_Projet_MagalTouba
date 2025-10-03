// src/pages/Home.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCalendar,
  FaMapMarkerAlt,
  FaBell,
  FaUsers,
  FaArrowRight,
  FaStar
} from 'react-icons/fa';
import authService from '../services/authService';

const Home = () => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [stats, setStats] = useState({
    evenements: 0,
    inscriptions: 0,
    favoris: 0,
    notifications: 0,
  });

  useEffect(() => {
    const authenticated = authService.isAuthenticated();
    setIsAuthenticated(authenticated);

    if (authenticated) {
      // Suppose que authService.getUser() retourne les infos utilisateur
      const currentUser = authService.getUser ? authService.getUser() : null;
      setUser(currentUser);
      loadUserStats();
    }
  }, []);

  // Fonction qui simule la récupération des stats utilisateur
  const loadUserStats = async () => {
    setStats({
      evenements: 12,
      inscriptions: 3,
      favoris: 7,
      notifications: 2,
    });
  };

  // Render pour visiteurs non authentifiés
  const renderWelcomeSection = () => (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="fade-in">
              <h1 className="display-4 fw-bold text-magal-primary mb-4">
                Bienvenue au Magal Touba 2025
              </h1>
              <p className="lead text-muted mb-4">
                Découvrez les événements, explorez les lieux saints et restez connecté avec la communauté mouride.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/register" className="btn btn-magal-primary btn-lg pulse-btn">
                  Rejoignez-nous <FaArrowRight className="ms-2" />
                </Link>
                <Link to="/login" className="btn btn-outline-success btn-lg">
                  Se connecter
                </Link>
              </div>
            </div>
          </div>
          <div className="col-lg-6 text-center slide-up">
            <div className="display-1 mb-4">🕌</div>
            <p className="text-muted">
              "Celui qui visite Touba avec foi et sincérité, sa visite équivaut à un pèlerinage à La Mecque"
            </p>
            <small className="text-success fw-semibold">– Cheikh Ahmadou Bamba</small>
          </div>
        </div>

        {/* Fonctionnalités */}
        <div className="row mt-5 pt-5">
          <div className="col-12 text-center mb-5">
            <h2 className="text-magal-primary">Fonctionnalités de l'Application</h2>
          </div>
          <div className="col-md-4 mb-4">
            <div className="magal-card text-center h-100 zoom-in">
              <div className="card-body p-4">
                <div className="text-magal-primary mb-3">
                  <FaCalendar size={48} />
                </div>
                <h5>Événements</h5>
                <p className="text-muted">
                  Découvrez le programme complet du Magal : conférences, prières, cérémonies.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="magal-card text-center h-100 zoom-in">
              <div className="card-body p-4">
                <div className="text-magal-primary mb-3">
                  <FaMapMarkerAlt size={48} />
                </div>
                <h5>Lieux Saints</h5>
                <p className="text-muted">
                  Explorez la Grande Mosquée, les centres de santé, hébergements et plus.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="magal-card text-center h-100 zoom-in">
              <div className="card-body p-4">
                <div className="text-magal-primary mb-3">
                  <FaBell size={48} />
                </div>
                <h5>Notifications</h5>
                <p className="text-muted">
                  Recevez les annonces et alertes importantes en temps réel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Render pour utilisateur connecté
  const renderDashboard = () => (
    <div className="bg-light min-vh-100 py-4">
      <div className="container">
        <div className="magal-card mb-4">
          <div className="card-body">
            <h2 className="text-magal-primary">
              Assalamou Alaykoum, {user?.prenom || 'utilisateur'} !
            </h2>
            <p className="text-muted">Bienvenue sur votre espace personnel Magal Touba 2025</p>
          </div>
        </div>

        {/* Stats utilisateur */}
        <div className="row mb-4">
          <div className="col-md-3 col-sm-6 mb-3">
            <div className="magal-card slide-up">
              <div className="card-body text-center">
                <div className="text-primary mb-2">
                  <FaCalendar size={32} />
                </div>
                <div className="h4 mb-1">{stats.evenements}</div>
                <small className="text-muted">Événements disponibles</small>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 mb-3">
            <div className="magal-card slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="card-body text-center">
                <div className="text-success mb-2">
                  <FaUsers size={32} />
                </div>
                <div className="h4 mb-1">{stats.inscriptions}</div>
                <small className="text-muted">Mes inscriptions</small>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 mb-3">
            <div className="magal-card slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="card-body text-center">
                <div className="text-warning mb-2">
                  <FaStar size={32} />
                </div>
                <div className="h4 mb-1">{stats.favoris}</div>
                <small className="text-muted">Lieux favoris</small>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 mb-3">
            <div className="magal-card slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="card-body text-center">
                <div className="text-info mb-2">
                  <FaBell size={32} />
                </div>
                <div className="h4 mb-1">{stats.notifications}</div>
                <small className="text-muted">Notifications</small>
              </div>
            </div>
          </div>
        </div>

        {/* Actions rapides */}
        <div className="row">
          <div className="col-md-8 mb-4">
            <div className="magal-card">
              <div className="card-header bg-transparent">
                <h5 className="mb-0 text-magal-primary">Actions Rapides</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <Link to="/evenements" className="btn btn-outline-primary w-100 py-3 transition-all">
                      <FaCalendar className="mb-2 d-block" size={24} />
                      Explorer les Événements
                    </Link>
                  </div>
                  <div className="col-md-6 mb-3">
                    <Link to="/points-interet" className="btn btn-outline-success w-100 py-3 transition-all">
                      <FaMapMarkerAlt className="mb-2 d-block" size={24} />
                      Découvrir les Lieux
                    </Link>
                  </div>
                  <div className="col-md-6 mb-3">
                    <Link to="/mes-inscriptions" className="btn btn-outline-info w-100 py-3 transition-all">
                      <FaUsers className="mb-2 d-block" size={24} />
                      Mes Inscriptions
                    </Link>
                  </div>
                  <div className="col-md-6 mb-3">
                    <Link to="/mes-favoris" className="btn btn-outline-warning w-100 py-3 transition-all">
                      <FaStar className="mb-2 d-block" size={24} />
                      Mes Favoris
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Citation du jour */}
          <div className="col-md-4 mb-4">
            <div className="magal-card">
              <div className="card-header bg-transparent">
                <h5 className="mb-0 text-magal-primary">Citation du Jour</h5>
              </div>
              <div className="card-body text-center">
                <blockquote className="blockquote">
                  <p className="mb-3">"La patience est la clé de la délivrance"</p>
                  <footer className="blockquote-footer">
                    <cite title="Source">Cheikh Ahmadou Bamba</cite>
                  </footer>
                </blockquote>
                <div className="text-center mt-4">
                  <span className="display-6">🤲</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return isAuthenticated ? renderDashboard() : renderWelcomeSection();
};

export default Home;
