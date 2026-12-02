import { HashRouter, Routes, Route } from 'react-router'
import Preferences from './contexte/Preferences'
import Jeu from './contexte/Jeu'
import RetourEnHaut from './components/RetourEnHaut'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toasts from './components/jeu/Toasts'
import PanneauSucces from './components/jeu/PanneauSucces'
import FinDeQuete from './components/jeu/FinDeQuete'
import Accueil from './pages/Accueil'
import Projets from './pages/Projets'

function App() {
  return (
    <Preferences>
      <Jeu>
        <HashRouter>
          <RetourEnHaut />
          <Navbar />
          <main id="contenu" tabIndex={-1} className="outline-none">
            <Routes>
              <Route path="/" element={<Accueil />} />
              <Route path="/projets" element={<Projets />} />
            </Routes>
          </main>
          <Footer />
          <Toasts />
          <PanneauSucces />
          <FinDeQuete />
        </HashRouter>
      </Jeu>
    </Preferences>
  )
}

export default App
