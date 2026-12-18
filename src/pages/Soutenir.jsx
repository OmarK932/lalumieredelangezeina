import { Bouton, PhotoRayons, Titre, usePage } from '../composants.jsx'
import { asso } from '../contenu.js'
import gilet from '../photos/gilet.jpg'

export default function Soutenir() {
  usePage("Nous soutenir | La Lumière de l'Ange Zeina", 'Devenir bénévole, faire un don, proposer un partenariat ou faire connaître l\'association.')
  return (
    <>
      <Titre titre="Nous soutenir">Du temps, un don, un contact, un partage : chacun aide à sa façon.</Titre>
      <section className="cadre bloc duo">
        <div className="facons">
          <article>
            <h2>Donner du temps</h2>
            <p>Cuisine, stands, ateliers, transport : dites-nous ce que vous aimez faire et quand vous êtes libre.</p>
            <Bouton to="/contact?sujet=benevole">Devenir bénévole</Bouton>
          </article>
          <article>
            <h2>Faire un don</h2>
            <p>Argent, denrées ou matériel : écrivez-nous pour savoir ce qui est utile en ce moment.</p>
            {asso.lienDon
              ? <a className="bouton" href={asso.lienDon} target="_blank" rel="noreferrer">Faire un don</a>
              : <Bouton to="/contact?sujet=don">Proposer un don</Bouton>}
          </article>
          <article>
            <h2>Devenir partenaire</h2>
            <p>Commerces, mairies, écoles, associations : prêtez une salle, offrez des invendus, montons une action ensemble.</p>
            <Bouton to="/contact?sujet=partenaire">Proposer un partenariat</Bouton>
          </article>
          <article>
            <h2>Nous faire connaître</h2>
            <p>
              Suivez et partagez nos publications : {asso.reseaux.map((r, i) => (
                <span key={r.nom}>{i > 0 && ', '}<a href={r.url} target="_blank" rel="noreferrer">{r.nom}</a></span>
              ))}.
            </p>
          </article>
        </div>
        <PhotoRayons src={gilet} position="82% 64%" alt="Une bénévole de dos, le logo de l'association sur son gilet jaune" />
      </section>
    </>
  )
}
