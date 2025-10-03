// src/pages/Services.js
import React from 'react';
import { FaBed, FaBus, FaUtensils, FaClinicMedical, FaShieldAlt, FaInfoCircle } from 'react-icons/fa';

const services = [
  {
    title: 'Hébergement',
    description: 'Réservation de logements pour les pèlerins, confort et sécurité garantis.',
    icon: <FaBed />,
    color: 'primary'
  },
  {
    title: 'Transport',
    description: 'Mise à disposition de bus et navettes depuis toutes les régions.',
    icon: <FaBus />,
    color: 'success'
  },
  {
    title: 'Restauration',
    description: 'Repas gratuits et variés disponibles dans plusieurs sites.',
    icon: <FaUtensils />,
    color: 'danger'
  },
  {
    title: 'Assistance médicale',
    description: 'Postes de santé avec équipes médicales disponibles 24h/24.',
    icon: <FaClinicMedical />,
    color: 'warning'
  },
  {
    title: 'Sécurité',
    description: 'Présence des forces de l’ordre pour assurer la tranquillité.',
    icon: <FaShieldAlt />,
    color: 'info'
  },
  {
    title: 'Information & orientation',
    description: 'Aide à l’orientation des visiteurs avec points d’accueil.',
    icon: <FaInfoCircle />,
    color: 'secondary'
  },
];

const Services = () => {
  return (
    <div className="min-vh-100 bg-light py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="text-magal-primary fw-bold">Nos Services</h1>
          <p className="text-muted">Découvrez l'ensemble des services offerts pendant le Magal de Touba 2025.</p>
        </div>

        <div className="row">
          {services.map((service, index) => (
            <div key={index} className="col-md-6 col-lg-4 mb-4">
              <div className={`card h-100 shadow-sm border-0 fade-in-top`}>
                <div className={`card-body text-center`}>
                  <div className={`display-4 text-${service.color} mb-3`}>
                    {service.icon}
                  </div>
                  <h5 className="card-title fw-semibold">{service.title}</h5>
                  <p className="card-text text-muted">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Services;
