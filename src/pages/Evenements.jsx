import { Appel, Bouton, Titre, usePage } from '../composants.jsx'
import { asso, evenements } from '../contenu.js'
import stand from '../photos/stand.jpg'
import fete from '../photos/fete.jpg'

const jour = (d) => new Date(`${d}T12:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export default function Evenements() {
  usePage("Événements | La Lumière de l'Ange Zeina", 'Les prochains rendez-vous solidaires et ateliers de premiers secours de l\'association.')
  const n = new Date()
  const aujourdhui = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`
  const aVenir = evenements.filter((e) => e.date >= aujourdhui).sort((a, b) => a.date.localeCompare(b.date))
  const instagram = asso.reseaux.find((r) => r.nom === 'Instagram')

  return (
    <>
      <Titre titre="Événements">Stands, fêtes de quartier, ateliers : venez nous rencontrer.</Titre>
      <section className="cadre bloc">
        <h2>Prochains rendez-vous</h2>
        {aVenir.length ? (
          <ul className="agenda">
            {aVenir.map((e) => (
              <li key={e.date + e.titre}>
                <time dateTime={e.date}>{jour(e.date)}{e.heure && <span>{e.heure}</span>}</time>
                <div><h3>{e.titre}</h3><p>{e.lieu}</p></div>
                <Bouton to={`/contact?sujet=${e.sujet ?? 'autre'}`}>Participer</Bouton>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <p className="texte">
              La prochaine date n'est pas encore fixée. Elle sera annoncée ici et
              sur <a href={instagram.url} target="_blank" rel="noreferrer">notre compte Instagram</a>.
            </p>
            <Bouton to="/contact">Nous proposer une date</Bouton>
          </>
        )}
      </section>
      <section className="cadre bloc souvenirs">
        <h2>En images</h2>
        <figure><img src={stand} alt="L'équipe derrière son stand de crêpes" /><figcaption>Crêpes, boissons et bonne humeur sur notre stand.</figcaption></figure>
        <figure><img src={fete} alt="Tables, tentes et scène installées au pied des immeubles" /><figcaption>Grandes tables et scène au pied des immeubles.</figcaption></figure>
      </section>
      <Appel titre="Un coup de main pour le prochain ?">
        <Bouton to="/contact?sujet=benevole">Devenir bénévole</Bouton>
      </Appel>
    </>
  )
}
