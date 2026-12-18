import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { asso } from './contenu.js'
import logo from './photos/logo.png'
import Accueil from './pages/Accueil.jsx'
import Actions from './pages/Actions.jsx'
import PremiersSecours from './pages/PremiersSecours.jsx'
import Evenements from './pages/Evenements.jsx'
import Soutenir from './pages/Soutenir.jsx'
import Contact from './pages/Contact.jsx'
import MentionsLegales from './pages/MentionsLegales.jsx'
import Introuvable from './pages/Introuvable.jsx'

const menu = [
  ['/actions', 'Nos actions'],
  ['/premiers-secours', 'Premiers secours'],
  ['/evenements', 'Événements'],
  ['/soutenir', 'Nous soutenir'],
  ['/contact', 'Contact'],
]

function Entete() {
  const [ouvert, setOuvert] = useState(false)
  const { pathname, search } = useLocation()
  useEffect(() => setOuvert(false), [pathname, search])

  return (
    <header className="entete" onKeyDown={(e) => e.key === 'Escape' && setOuvert(false)}>
      <div className="cadre entete-ligne">
        <Link to="/" className="marque">
          <img src={logo} alt="" width="64" height="61" />
          <span>La Lumière <br />de l'Ange Zeina</span>
        </Link>
        <button className="menu-bouton" aria-expanded={ouvert} aria-controls="menu" onClick={() => setOuvert(!ouvert)}>
          {ouvert ? 'Fermer' : 'Menu'}
        </button>
        <nav id="menu" className={ouvert ? 'menu ouvert' : 'menu'} aria-label="Menu principal" onClick={(e) => e.target.closest('a') && setOuvert(false)}>
          {menu.map(([url, nom]) => <NavLink key={url} to={url}>{nom}</NavLink>)}
        </nav>
      </div>
    </header>
  )
}

function Pied() {
  return (
    <footer className="pied">
      <div className="cadre pied-grille">
        <div>
          <p className="pied-nom">{asso.nom}</p>
          <p>Association loi 1901</p>
        </div>
        <ul>
          <li><a href={`tel:${asso.telephoneLien}`}>{asso.telephone}</a></li>
          <li><a href={`mailto:${asso.email}`}>{asso.email}</a></li>
        </ul>
        <ul>
          {asso.reseaux.map((r) => <li key={r.nom}><a href={r.url} target="_blank" rel="noreferrer">{r.nom}</a></li>)}
        </ul>
        <ul>
          <li><Link to="/contact">Nous écrire</Link></li>
          <li><Link to="/mentions-legales">Mentions légales et données personnelles</Link></li>
        </ul>
      </div>
    </footer>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const principal = useRef(null)
  const premier = useRef(true)

  // À chaque changement de page : retour en haut, et le lecteur d'écran repart du contenu.
  useEffect(() => {
    if (premier.current) { premier.current = false; return }
    window.scrollTo(0, 0)
    principal.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <>
      <a className="evitement" href="#contenu" onClick={(e) => { e.preventDefault(); principal.current.focus() }}>Aller au contenu</a>
      <Entete />
      <main id="contenu" ref={principal} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/actions" element={<Actions />} />
          <Route path="/premiers-secours" element={<PremiersSecours />} />
          <Route path="/evenements" element={<Evenements />} />
          <Route path="/soutenir" element={<Soutenir />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </main>
      <Pied />
    </>
  )
}
