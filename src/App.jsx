import { useState } from 'react'
import './index.css'

const HEROES = [
  {
    id: 'cian',
    name: 'El Arquitecto del Nexo',
    career: 'Ingeniería de Software',
    desc: 'Manipula la realidad binaria para construir puentes de datos imposibles.',
    image: '/assets/nexus_architect_card.png',
    imageMobile: '/assets/nexus_architect_mobile.png',
    history: 'En un mundo amenazado por el caos digital, el Arquitecto re-escribe el código de la realidad. Su visión le permite ver el nexo entre todas las cosas.',
    questions: [
      { q: '¿Prefieres construir estructuras desde cero o arreglar lo que ya existe?', a1: 'Construir desde cero', a2: 'Analizar y reparar' },
      { q: '¿Te atraen más los lenguajes abstractos o los resultados tangibles?', a1: 'Abstracción y lógica', a2: 'Visualización inmediata' },
      { q: 'Ante un problema complejo, ¿lo divides en partes pequeñas?', a1: 'Siempre, es la base', a2: 'Prefiero verlo como un todo' }
    ],
    curriculum: ['Introducción a la Programación', 'Estructuras de Datos', 'Arquitectura de Software', 'Bases de Datos', 'Inteligencia Artificial']
  },
  {
    id: 'green',
    name: 'La Guardiana Molecular',
    career: 'Medicina & Biotecnología',
    desc: 'Sincroniza su esencia con las células para regenerar la vida misma.',
    image: '/assets/molecular_guardian.png',
    history: 'Donde otros ven enfermedad, ella ve un patrón interrumpido. Con un pulso esmeralda, restaura la armonía biográfica de los seres vivos.',
    questions: [
      { q: '¿Te apasiona entender cómo funciona la vida a nivel microscópico?', a1: 'Es fascinante', a2: 'Prefiero lo macro' },
      { q: '¿Sueles mantener la calma en situaciones de emergencia?', a1: 'Me enfoco en la solución', a2: 'Me toma tiempo reaccionar' },
      { q: '¿Te interesa investigar curas para enfermedades complejas?', a1: 'Es mi propósito', a2: 'Prefiero la práctica clínica' }
    ],
    curriculum: ['Biología Celular', 'Anatomía Humana', 'Genética Molecular', 'Farmacología', 'Inmunología']
  },
  {
    id: 'obsidian',
    name: 'El Forjador de Titanes',
    career: 'Ingeniería Civil',
    desc: 'Su voluntad transmutada da forma a las estructuras más imponentes de la Tierra.',
    image: '/assets/titan_forger.png',
    history: 'Frente a las fuerzas de la naturaleza, el Forjador eleva monumentos de voluntad. No solo construye edificios, moldea el futuro de las ciudades.',
    questions: [
      { q: '¿Te imaginas diseñando puentes o rascacielos que duren siglos?', a1: 'Definitivamente', a2: 'Prefiero cosas más pequeñas' },
      { q: '¿Disfrutas trabajar al aire libre y en grandes obras?', a1: 'Me encanta la acción', a2: 'Prefiero la oficina' },
      { q: '¿Eres bueno visualizando objetos en 3D?', a1: 'Tengo gran percepción espacial', a2: 'Me cuesta un poco' }
    ],
    curriculum: ['Cálculo y Física', 'Mecánica de Suelos', 'Diseño Estructural', 'Hidráulica', 'Gestión de Obras']
  }
]

function App() {
  const [view, setView] = useState('intro')
  const [selectedHero, setSelectedHero] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)

  const enterApp = () => {
    setView('selection')
  }

  const handleSelect = (hero) => {
    setSelectedHero(hero)
    setView('narrative')
  }

  const startQuiz = () => {
    setCurrentQuestion(0)
    setView('quiz')
  }

  const handleAnswer = () => {
    if (currentQuestion < selectedHero.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      setView('unlocked')
    }
  }

  const reset = () => {
    setView('selection')
    setSelectedHero(null)
    setCurrentQuestion(0)
  }

  if (view === 'quiz') {
    const q = selectedHero.questions[currentQuestion]
    return (
      <div className="container narrative-container">
        <h1>Prueba de Sincronía</h1>
        <p className="card-career">Pregunta {currentQuestion + 1} de 3</p>
        <div style={{ marginTop: '2rem', padding: '2rem', background: 'var(--card-bg)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <h2 style={{ marginBottom: '2rem' }}>{q.q}</h2>
          <div className="quiz-options-container">
            <button className="btn" onClick={handleAnswer}>{q.a1}</button>
            <button className="btn btn-ghost" onClick={handleAnswer} style={{ margin: 0 }}>{q.a2}</button>
          </div>
        </div>
      </div>
    )
  }

  if (view === 'unlocked') {
    return (
      <div className="container selection-view">
        <h1 style={{ color: 'var(--accent-green)' }}>¡Poder Desbloqueado!</h1>
        <p className="subtitle">Tu esencia está en total sincronía con {selectedHero.name}.</p>

        <div className="narrative-container" style={{ margin: '0 auto' }}>
          <div style={{ padding: '2rem', background: 'var(--card-bg)', borderRadius: '20px', border: '2px solid var(--accent-green)' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Malla Curricular: {selectedHero.career}</h2>
            <ul style={{ listStyle: 'none', textAlign: 'left', padding: 0 }}>
              {selectedHero.curriculum.map((item, i) => (
                <li key={i} style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center' }}>
                  <span style={{ color: 'var(--accent-green)', marginRight: '1rem' }}>✦</span> {item}
                </li>
              ))}
            </ul>
            <button className="btn" onClick={reset}>Finalizar y Volver</button>
          </div>
        </div>
      </div>
    )
  }

  if (view === 'narrative') {
    return (
      <div className="container narrative-container">
        <h1 style={{ textAlign: 'left', fontSize: '2.5rem' }}>Tu Sincronía: {selectedHero.name}</h1>
        <p className="card-career" style={{ marginBottom: '2rem' }}>{selectedHero.career}</p>

        <div className="narrative-flex-layout">
          <img
            src={window.innerWidth <= 480 && selectedHero.imageMobile ? selectedHero.imageMobile : selectedHero.image}
            alt={selectedHero.name}
            className="card-image narrative-hero-img"
          />
          <div className="narrative-info-panel">
            <p className="subtitle narrative-story-text">
              {selectedHero.history}
            </p>
            <div className="sync-box">
              <h3>Sincronización Requerida</h3>
              <p>Debes validar tu afinidad para desbloquear el poder y la malla curricular de esta carrera.</p>
              <button className="btn" onClick={startQuiz}>Iniciar Prueba</button>
            </div>
            <button className="btn btn-ghost" onClick={reset}>Volver a Elegir</button>
          </div>
        </div>
      </div>
    )
  }

  if (view === 'intro') {
    return (
      <div className="intro-page">
        <div className="intro-overlay"></div>
        <img src="/assets/via_vocatio_city.png" alt="Vía Vocatio" className="intro-bg" />
        <div className="intro-content">
          <p className="intro-tag">Bienvenido a la Metrópolis del Destino</p>
          <h1 className="intro-title">Vía Vocatio</h1>
          <p className="intro-description">
            En un mundo donde tu profesión es tu superpoder, el Salón de Espejos te espera para revelar tu verdadera sincronía metahumana.
          </p>
          <button className="btn btn-primary" onClick={enterApp}>
            Ingresar al Salón de Espejos
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container selection-view">
      <h1>Vía Vocatio</h1>
      <p className="subtitle">Despierta tu Sincronía ancestral. Elige la carta que resuena con tu esencia metahumana.</p>

      <div className="card-grid">
        {HEROES.map((hero) => (
          <div
            key={hero.id}
            className={`hero-card ${hero.id}`}
            onClick={() => handleSelect(hero)}
          >
            <div className="card-inner">
              <img
                src={window.innerWidth <= 480 && hero.imageMobile ? hero.imageMobile : hero.image}
                alt={hero.name}
                className="card-image"
              />
              <p className="card-career">{hero.career}</p>
              <h2 className="card-title">{hero.name}</h2>
              <p className="card-desc">{hero.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
