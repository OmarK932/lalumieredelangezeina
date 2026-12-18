import { Bouton, Titre, usePage } from '../composants.jsx'

export default function Introuvable() {
  usePage("Page introuvable | La Lumière de l'Ange Zeina", 'Cette page n\'existe pas.')
  return (
    <>
      <Titre titre="Cette page n'existe pas">Elle a peut-être changé d'adresse avec le nouveau site.</Titre>
      <div className="cadre bloc"><Bouton to="/">Retour à l'accueil</Bouton></div>
    </>
  )
}
