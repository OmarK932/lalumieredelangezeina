import { Bouton, Titre, usePage } from '../composants.jsx'
import secours from '../photos/secours.jpg'

const gestes = [
  ['Alerter', 'Appeler le bon numéro, donner le lieu et l\'état de la victime, ne pas raccrocher trop tôt.'],
  ['Mettre en position latérale de sécurité', 'Protéger une personne inconsciente qui respire.'],
  ['Masser', 'Commencer le massage cardiaque sans attendre quand une personne ne respire plus.'],
  ['Défibriller', "Allumer l'appareil et se laisser guider par sa voix."],
]
const numeros = [['15', 'SAMU'], ['18', 'Pompiers'], ['112', "Numéro d'urgence européen"], ['114', 'Par SMS, pour les personnes sourdes ou malentendantes']]

export default function PremiersSecours() {
  usePage("Initiation aux premiers secours | La Lumière de l'Ange Zeina", 'Ateliers ouverts à tous, sans prérequis : alerte, massage cardiaque, position latérale de sécurité, défibrillateur.')
  return (
    <>
      <Titre titre="Les gestes qui sauvent">
        Des ateliers de quelques heures, ouverts à tous, pour savoir quoi faire avant l'arrivée des secours.
      </Titre>
      <section className="cadre bloc duo">
        <div>
          <h2>Ce que vous apprendrez</h2>
          <dl className="gestes">
            {gestes.map(([g, t]) => <div key={g}><dt>{g}</dt><dd>{t}</dd></div>)}
          </dl>
          <Bouton to="/contact?sujet=secours">Participer à un atelier</Bouton>
        </div>
        <img className="haute" src={secours} style={{ objectPosition: '45% 60%' }} alt="Un formateur montre comment vérifier la respiration sur un mannequin" />
      </section>
      <section className="numeros">
        <div className="cadre">
          <h2>En cas d'urgence, appelez</h2>
          <ul>{numeros.map(([n, t]) => <li key={n}><a href={n === '114' ? 'sms:114' : `tel:${n}`}>{n}</a><span>{t}</span></li>)}</ul>
        </div>
      </section>
      <section className="cadre bloc">
        <h2>Une école, une association, une entreprise ?</h2>
        <p className="texte">Écrivez-nous avec le nombre de participants et vos disponibilités, nous verrons ensemble ce qui est possible.</p>
        <Bouton to="/contact?sujet=secours">Organiser un atelier</Bouton>
      </section>
    </>
  )
}
