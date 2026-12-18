import { Appel, Bouton, Titre, usePage } from '../composants.jsx'
import equipe from '../photos/equipe-cuisine.jpg'
import formation from '../photos/formation.jpg'
import fete from '../photos/fete.jpg'
import bouchons from '../photos/bouchons.jpg'

const actions = [
  {
    titre: 'Repas et colis', photo: equipe, position: '50% 22%',
    alt: 'Trois bénévoles en charlotte et tablier lèvent le pouce',
    texte: "Nous préparons des repas et des sacs de courses pour les personnes et les familles qui en ont besoin.",
    lien: ['/contact?sujet=aide', "Demander de l'aide"],
  },
  {
    titre: 'Accompagnement des familles', photo: fete, position: '70% 50%',
    alt: 'Des habitants discutent autour de grandes tables installées en plein air',
    texte: "Une situation difficile se règle rarement seul. Nous écoutons, nous cherchons avec vous ce qui peut améliorer votre quotidien, avec l'appui de nos bénévoles et de nos partenaires.",
    lien: ['/contact?sujet=aide', 'Parler de votre situation'],
  },
  {
    titre: 'Initiation aux premiers secours', photo: formation, position: '20% 40%',
    alt: 'Un formateur en gilet jaune explique les gestes devant un écran',
    texte: "Nos ateliers apprennent à réagir vite et bien en cas d'urgence. Ils sont ouverts à tous, sans prérequis.",
    lien: ['/premiers-secours', 'Découvrir les ateliers'],
  },
  {
    titre: 'Collecte de bouchons', photo: bouchons, position: '50% 0%', format: '800 / 375',
    alt: 'Des dizaines de grands sacs remplis de bouchons en plastique colorés',
    texte: "Vos bouchons en plastique ne vont pas à la poubelle : mettez-les de côté et contactez-nous pour les déposer.",
    lien: ['/contact', 'Déposer des bouchons'],
  },
]

export default function Actions() {
  usePage("Nos actions | La Lumière de l'Ange Zeina", 'Repas et colis, accompagnement des familles, initiation aux premiers secours, collecte de bouchons.')
  return (
    <>
      <Titre titre="Nos actions">
        Aider les personnes dans le besoin par des actions solidaires et éducatives, au plus près du quotidien.
      </Titre>
      <div className="cadre bloc liste-actions">
        {actions.map((a) => (
          <article key={a.titre} className="duo">
            <img src={a.photo} alt={a.alt} style={{ objectPosition: a.position, aspectRatio: a.format }} />
            <div>
              <h2>{a.titre}</h2>
              <p className="texte">{a.texte}</p>
              <Bouton to={a.lien[0]}>{a.lien[1]}</Bouton>
            </div>
          </article>
        ))}
      </div>
      <Appel titre="Envie de rejoindre l'équipe ?">
        <Bouton to="/contact?sujet=benevole">Devenir bénévole</Bouton>
      </Appel>
    </>
  )
}
