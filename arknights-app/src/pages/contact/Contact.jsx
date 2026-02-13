import { useState } from 'react';
import Header from '../../components/header/Header';
import Footer from '../../components/footer/Footer';
import MapLocation from '../../components/map-location/MapLocation';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="page">
      <Header />
      
      <main className="contact-main">
        <section className="contact-hero">
          <h1 className="page-title">Contáctanos</h1>
          <p className="page-description">
            ¿Tienes preguntas sobre Rhodes Island? ¿Interesado en unirte como operador?
            Estamos aquí para ayudarte.
          </p>
        </section>

        <section className="contact-content">
          <div className="contact-grid">
            <div className="contact-info-section">
              <h2 className="section-heading">Información de Contacto</h2>
              
              <div className="info-card">
                <div className="info-icon">📍</div>
                <div className="info-content">
                  <h3 className="info-title">Ubicación</h3>
                  <p className="info-text">
                    Sede Central de Rhodes Island<br />
                    Terra, Región de Lungmen<br />
                    Código Postal: RI-2025
                  </p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">📧</div>
                <div className="info-content">
                  <h3 className="info-title">Email</h3>
                  <p className="info-text">
                    info@rhodesisland.terra<br />
                    reclutamiento@rhodesisland.terra
                  </p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">📱</div>
                <div className="info-content">
                  <h3 className="info-title">Teléfono</h3>
                  <p className="info-text">
                    +886 (0) 2025-RHODES<br />
                    Lun - Vie: 9:00 - 18:00
                  </p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">⏰</div>
                <div className="info-content">
                  <h3 className="info-title">Horario de Atención</h3>
                  <p className="info-text">
                    Lunes a Viernes: 9:00 - 18:00<br />
                    Sábados: 10:00 - 14:00<br />
                    Domingos: Cerrado
                  </p>
                </div>
              </div>
            </div>

            <div className="contact-form-section">
              <h2 className="section-heading">Envíanos un Mensaje</h2>
              
              {isSubmitted && (
                <div className="success-message">
                  ✅ ¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Nombre Completo *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Tu nombre"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="tu@email.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Asunto *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="form-input"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Motivo de contacto"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Mensaje *</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Escribe tu mensaje aquí..."
                  ></textarea>
                </div>

                <button type="submit" className="submit-button">
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>

          <div className="map-section">
            <h2 className="section-heading">Nuestra Ubicación</h2>
            <MapLocation 
              latitude={37.5665}
              longitude={126.9780}
              title="Sede Central de Rhodes Island"
            />
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

export default Contact;
