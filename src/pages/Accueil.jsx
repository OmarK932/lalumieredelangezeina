import { Link } from 'react-router-dom'
import { Appel, Bouton, PhotoRayons, usePage } from '../composants.jsx'
import barquettes from '../photos/barquettes.jpg'
import cuisine from '../photos/cuisine.jpg'
import gilet from '../photos/gilet.jpg'
import colis from '../photos/colis.jpg'
import secours from '../photos/secours.jpg'
import stand from '../photos/stand.jpg'

export default function Accueil() {
  usePage(
    "La Lumière de l'Ange Zeina, association solidaire",
    'Association loi 1901 : repas et colis, accompagnement des familles en difficulté, événements solidaires et initiation aux premiers secours.'
  )
  return (
    <>
      <section className="heros">
        <div className="cadre heros-grille">
          <div>
            <h1><span>Main dans la main, </span><span>nous y arriverons</span></h1>
            <p className="chapo">
              Nos bénévoles cuisinent, écoutent, accompagnent et forment aux gestes qui sauvent,
              aux côtés des familles et des personnes en difficulté.
            </p>
            <div className="boutons">
              <Bouton to="/contact?sujet=aide">Demander de l'aide</Bouton>
              <Bouton clair to="/contact?sujet=benevole">Devenir bénévole</Bouton>
            </div>
          </div>
          <PhotoRayons src={barquettes} position="50% 12%" alt="Trois bénévoles remplissent des dizaines de barquettes de repas alignées sur une longue table" />
        </div>
      </section>

      <section className="cadre bloc">
        <h2>Du faitout au sac de courses</h2>
        <p className="texte">
          Les jours de cuisine, une chaîne se forme autour des tables et chacun y prend une place.
        </p>
        <ol className="chaine">
          <li><img src={cuisine} alt="Des bénévoles devant de grandes marmites, les barquettes fermées au premier plan" /><h3>On cuisine</h3><p>Les bénévoles se retrouvent autour des grandes marmites.</p></li>
          <li><img src={gilet} style={{ objectPosition: '70% 72%' }} alt="Une bénévole de dos, le logo de l'association sur son gilet jaune, remplit les barquettes" /><h3>On remplit</h3><p>Les barquettes s'alignent, se remplissent, se ferment.</p></li>
          <li><img src={colis} style={{ objectPosition: '50% 45%' }} alt="Une quinzaine de sacs de courses noués, posés au sol" /><h3>On prépare les sacs</h3><p>Une fois noués, ils sont prêts à partir.</p></li>
        </ol>
        <p><Link to="/actions">Voir toutes nos actions</Link></p>
      </section>

      <section className="secours">
        <img src={secours} alt="Un formateur montre comment vérifier la respiration sur un mannequin, devant la banderole de l'association" />
        <div className="secours-texte">
          <h2>Apprenez à sauver une vie</h2>
          <p>
            Alerter, masser, mettre en position latérale de sécurité, utiliser un défibrillateur.
            Nos ateliers durent quelques heures et sont ouverts à tous, sans rien connaître au départ.
          </p>
          <Bouton to="/premiers-secours">Découvrir les ateliers</Bouton>
        </div>
      </section>

      <section className="cadre bloc duo">
        <div>
          <h2>On se retrouve aussi pour le plaisir</h2>
          <p className="texte">
            Stands de crêpes, fêtes de quartier, tombolas : ces rendez-vous rassemblent les habitants
            et soutiennent nos actions.
          </p>
          <p><Link to="/evenements">Voir les événements</Link></p>
        </div>
        <img src={stand} alt="Huit bénévoles souriants derrière le stand de crêpes de l'association" />
      </section>

      <Appel titre="Une heure ou une journée, votre aide compte">
        <Bouton to="/contact?sujet=benevole">Devenir bénévole</Bouton>
        <Bouton clair to="/soutenir">Autres façons d'aider</Bouton>
      </Appel>
    </>
  )
}
