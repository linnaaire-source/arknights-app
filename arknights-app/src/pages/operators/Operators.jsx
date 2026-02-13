import Header from '../../components/header/Header';
import Footer from '../../components/footer/Footer';
import OperatorCard from '../../components/operator-card/OperatorCard';
import './Operators.css';

function Operators() {
  const allOperators = [
    {
      id: 1,
      name: "Amiya",
      rarity: 5,
      role: "Caster",
      faction: "Rhodes Island",
      description: "Líder de Rhodes Island y caster de élite con habilidades de artes originarias."
    },
    {
      id: 2,
      name: "SilverAsh",
      rarity: 6,
      role: "Guard",
      faction: "Karlan Trade",
      description: "CEO de Karlan Trade y maestro espadachín con Truesilver Slash."
    },
    {
      id: 3,
      name: "Exusiai",
      rarity: 6,
      role: "Sniper",
      faction: "Penguin Logistics",
      description: "Mensajera con rifle automático y velocidad de ataque suprema."
    },
    {
      id: 4,
      name: "Texas",
      rarity: 5,
      role: "Vanguard",
      faction: "Penguin Logistics",
      description: "Vanguardia versátil con control de masas. Ex-mafiosa."
    },
    {
      id: 5,
      name: "Ch'en",
      rarity: 6,
      role: "Guard",
      faction: "Lungmen Guard",
      description: "Inspectora especial con espada Chi Xiao y daño explosivo."
    },
    {
      id: 6,
      name: "Blaze",
      rarity: 6,
      role: "Guard",
      faction: "Rhodes Island Elite",
      description: "Operadora con motosierra. Alto DPS sostenido para defensa."
    },
    {
      id: 7,
      name: "Eyjafjalla",
      rarity: 6,
      role: "Caster",
      faction: "Rhodes Island",
      description: "Caster volcánico con el mayor daño mágico del juego."
    },
    {
      id: 8,
      name: "Saria",
      rarity: 6,
      role: "Defender",
      faction: "Rhine Lab",
      description: "Defensora médica que cura aliados cercanos mientras bloquea enemigos."
    },
    {
      id: 9,
      name: "Ifrit",
      rarity: 6,
      role: "Caster",
      faction: "Rhine Lab",
      description: "Caster de área con lanzallamas. Daño masivo en línea recta."
    },
    {
      id: 10,
      name: "Hoshiguma",
      rarity: 6,
      role: "Defender",
      faction: "Lungmen Guard",
      description: "Tanque prácticamente indestructible con reflejo de daño."
    },
    {
      id: 11,
      name: "Ptilopsis",
      rarity: 5,
      role: "Medic",
      faction: "Rhine Lab",
      description: "Médica que acelera la regeneración de SP de todos los aliados."
    },
    {
      id: 12,
      name: "Lappland",
      rarity: 5,
      role: "Guard",
      faction: "Independent",
      description: "Guard de rango con habilidad para silenciar enemigos."
    }
  ];

  return (
    <div className="page">
      <Header />
      
      <main className="operators-main">
        <section className="operators-hero">
          <h1 className="page-title">Base de Datos de Operadores</h1>
          <p className="page-description">
            Explora nuestra completa base de datos de operadores. Cada uno con habilidades únicas
            y roles especializados para diferentes situaciones de combate.
          </p>
        </section>

        <section className="operators-content">
          <div className="operators-stats-bar">
            <div className="stat-badge">
              <span className="badge-icon">👥</span>
              <span className="badge-text">Total: {allOperators.length} Operadores</span>
            </div>
            <div className="stat-badge">
              <span className="badge-icon">⭐</span>
              <span className="badge-text">{allOperators.filter(op => op.rarity === 6).length} de 6★</span>
            </div>
            <div className="stat-badge">
              <span className="badge-icon">🎯</span>
              <span className="badge-text">{allOperators.filter(op => op.rarity === 5).length} de 5★</span>
            </div>
          </div>

          <div className="operators-full-grid">
            {allOperators.map((operator) => (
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
      </main>
      
      <Footer />
    </div>
  );
}

export default Operators;
