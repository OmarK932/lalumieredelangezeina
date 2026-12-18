import { Titre, usePage } from '../composants.jsx'
import { asso } from '../contenu.js'

const ou = (v) => v || <mark>à compléter</mark>

export default function MentionsLegales() {
  usePage("Mentions légales | La Lumière de l'Ange Zeina", 'Éditeur du site, hébergeur et données personnelles.')
  const { legal } = asso
  return (
    <>
      <Titre titre="Mentions légales" />
      <div className="cadre bloc prose">
        <h2>Éditeur</h2>
        <p>
          {asso.nom}, association loi 1901.<br />
          Siège : {ou(legal.siege)}<br />
          Numéro RNA : {ou(legal.rna)}<br />
          Responsable de la publication : {ou(legal.directeurPublication)}<br />
          {asso.telephone}, {asso.email}
        </p>
        <h2>Hébergeur</h2>
        <p>{ou(legal.hebergeur)}</p>
        <h2>Données personnelles</h2>
        <p>
          Le formulaire de contact transmet à l'association votre prénom, votre e-mail, votre téléphone si vous
          l'indiquez, et votre message. Ces informations servent à vous répondre, ne sont ni vendues ni cédées,
          et transitent par le service d'envoi Web3Forms. Elles sont supprimées quand elles ne sont plus utiles, au plus tard trois ans après notre dernier échange.
        </p>
        <p>
          Vous pouvez demander à les consulter, les corriger ou les supprimer en écrivant à {asso.email}.
          En cas de difficulté, vous pouvez saisir la <a href="https://www.cnil.fr" target="_blank" rel="noreferrer">CNIL</a>.
        </p>
        <h2>Cookies</h2>
        <p>Ce site ne dépose aucun cookie et n'utilise aucun outil de suivi.</p>
        <h2>Photos</h2>
        <p>Vous apparaissez sur une photo et souhaitez son retrait ? Écrivez-nous, nous la retirerons.</p>
      </div>
    </>
  )
}
