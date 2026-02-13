import Header from '../../components/header/Header';
import Footer from '../../components/footer/Footer';
import OperatorCard from '../../components/operator-card/OperatorCard';
import './Home.css';

function Home() {
  const operators = [
    {
      id: 1,
      name: "Amiya",
      rarity: 5,
      role: "Caster",
      faction: "Rhodes Island",
      description: "Líder de Rhodes Island y caster de élite. Posee habilidades únicas de artes originarias y un gran sentido de responsabilidad."
    },
    {
      id: 2,
      name: "SilverAsh",
      rarity: 6,
      role: "Guard",
      faction: "Karlan Trade",
      description: "CEO de Karlan Trade. Maestro espadachín con la habilidad Truesilver Slash capaz de eliminar múltiples enemigos."
    },
    {
      id: 3,
      name: "Exusiai",
      rarity: 6,
      role: "Sniper",
      faction: "Penguin Logistics",
      description: "Mensajera de Penguin Logistics con un rifle automático. Su velocidad de ataque es inigualable."
    },
    {
      id: 4,
      name: "Texas",
      rarity: 5,
      role: "Vanguard",
      faction: "Penguin Logistics",
      description: "Vanguardia versátil con habilidades de control de masas. Ex-miembro de una familia mafiosa."
    },
    {
      id: 5,
      name: "Ch'en",
      rarity: 6,
      role: "Guard",
      faction: "Lungmen Guard",
      description: "Inspectora especial de la Guardia de Lungmen. Especialista en daño explosivo con su espada Chi Xiao."
    },
    {
      id: 6,
      name: "Blaze",
      rarity: 6,
      role: "Guard",
      faction: "Rhodes Island Elite",
      description: "Operadora de élite con una motosierra. Excelente para mantener líneas defensivas con alto DPS sostenido."
    }
  ];

  return (
    <div className="page">
      <Header />
      
      <main className="home-main">
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              Bienvenido a <span className="highlight">Rhodes Island</span>
            </h1>
            <p className="hero-description">
              Una organización farmacéutica dedicada a la investigación y tratamiento de la Oripathy.
              Reclutamos a los mejores operadores para proteger a los Infectados y crear un mundo mejor.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">200+</span>
                <span className="stat-label">Operadores</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Misiones</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10M+</span>
                <span className="stat-label">Doctores</span>
              </div>
            </div>
          </div>
        </section>

        <section className="operators-section">
          <h2 className="section-title">Operadores Destacados</h2>
          <p className="section-description">
            Conoce a algunos de nuestros operadores más destacados en Rhodes Island
          </p>
          
          <div className="operators-grid">
            {operators.map((operator) => (
              <OperatorCard
                key={operator.id}
                name={operator.name}
                rarity={operator.rarity}
                role={operator.role}
                faction={operator.faction}
                description={operator.description}
              />
            ))}
          </div>
        </section>

        <section className="features-section">
          <h2 className="section-title">¿Por Qué Unirse a Rhodes Island?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3 className="feature-title">Protección</h3>
              <p className="feature-description">
                Protegemos a los Infectados y luchamos por sus derechos en un mundo hostil.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔬</div>
              <h3 className="feature-title">Investigación</h3>
              <p className="feature-description">
                Investigamos activamente una cura para la Oripathy y sus efectos devastadores.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3 className="feature-title">Comunidad</h3>
              <p className="feature-description">
                Una familia unida de operadores de diversas procedencias y habilidades.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚔️</div>
              <h3 className="feature-title">Entrenamiento</h3>
              <p className="feature-description">
                Entrenamiento de élite para desarrollar tus habilidades y convertirte en el mejor operador.
              </p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

export default Home;
