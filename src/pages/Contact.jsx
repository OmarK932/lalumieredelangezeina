import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Titre, usePage } from '../composants.jsx'
import { asso } from '../contenu.js'

const sujets = {
  aide: "J'ai besoin d'aide",
  benevole: 'Je veux devenir bénévole',
  secours: 'Un atelier de premiers secours',
  don: 'Un don',
  partenaire: 'Un partenariat',
  autre: 'Autre chose',
}
const apercu = import.meta.env.MODE === 'apercu'

export default function Contact() {
  usePage("Contact | La Lumière de l'Ange Zeina", `Écrivez-nous ou appelez le ${asso.telephone}.`)
  const [params] = useSearchParams()
  const demande = params.get('sujet')
  const [sujet, setSujet] = useState(sujets[demande] ? demande : 'autre')
  const [etat, setEtat] = useState('pret')
  const retour = useRef(null)

  useEffect(() => { if (sujets[demande]) setSujet(demande) }, [demande])
  useEffect(() => { if (etat !== 'pret' && etat !== 'envoi') retour.current?.focus() }, [etat])

  async function envoyer(e) {
    e.preventDefault()
    const formulaire = e.currentTarget
    if (apercu) return setEtat('apercu')
    setEtat('envoi')
    try {
      if (!asso.cleFormulaire) throw new Error('clé manquante')
      const d = Object.fromEntries(new FormData(formulaire))
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: asso.cleFormulaire,
          subject: `[Site] ${sujets[d.sujet] ?? sujets.autre}`,
          from_name: 'Site La Lumière de l\'Ange Zeina',
          botcheck: d.site,
          Sujet: sujets[d.sujet] ?? sujets.autre,
          Prénom: d.prenom,
          email: d.email,
          Téléphone: d.telephone,
          message: d.message,
        }),
      })
      const reponse = await r.json()
      if (!r.ok || !reponse.success) throw new Error()
      formulaire.reset()
      setEtat('envoye')
    } catch {
      setEtat('erreur')
    }
  }

  return (
    <>
      <Titre titre="Contact">Une question, un besoin, une envie d'aider : écrivez-nous ou appelez.</Titre>
      <div className="cadre bloc contact">
        <form onSubmit={envoyer}>
          <p className="avis">Pour l'instant, contactez-nous directement par e-mail ou par téléphone : <a href={`mailto:${asso.email}`}>{asso.email}</a> ou <a href={`tel:${asso.telephoneLien}`}>{asso.telephone}</a>.</p>
          <label>Votre message concerne
            <select name="sujet" value={sujet} onChange={(e) => setSujet(e.target.value)}>
              {Object.entries(sujets).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
            </select>
          </label>
          <div className="deux">
            <label>Prénom<input name="prenom" autoComplete="given-name" maxLength={100} /></label>
            <label>Téléphone (facultatif)<input name="telephone" type="tel" autoComplete="tel" maxLength={30} /></label>
          </div>
          <label>Adresse e-mail<input name="email" type="email" autoComplete="email" required maxLength={150} /></label>
          <label>Message<textarea name="message" rows="6" required maxLength={5000} /></label>
          <label className="piege" aria-hidden="true">Ne pas remplir<input name="site" tabIndex={-1} autoComplete="off" /></label>
          <p className="note">
            Vos informations servent uniquement à vous répondre. <Link to="/mentions-legales">En savoir plus</Link>
          </p>
          <button className="bouton" disabled={etat === 'envoi'}>{etat === 'envoi' ? 'Envoi en cours' : 'Envoyer le message'}</button>
          <div ref={retour} tabIndex={-1} role="status">
            {etat === 'envoye' && <p className="retour">Message envoyé. Nous vous répondrons par e-mail.</p>}
            {etat === 'erreur' && <p className="retour">Le message n'est pas parti. Écrivez à {asso.email} ou appelez le {asso.telephone}.</p>}
            {etat === 'apercu' && <p className="retour">Ceci est un aperçu du site : aucun message n'a été envoyé. Le formulaire fonctionnera une fois le site en ligne.</p>}
          </div>
        </form>
        <aside>
          <h2>Par téléphone</h2>
          <p className="grand"><a href={`tel:${asso.telephoneLien}`}>{asso.telephone}</a></p>
          <h2>Par e-mail</h2>
          <p><a href={`mailto:${asso.email}`}>{asso.email}</a></p>
          <h2>Sur les réseaux</h2>
          <ul>{asso.reseaux.map((r) => <li key={r.nom}><a href={r.url} target="_blank" rel="noreferrer">{r.nom}</a></li>)}</ul>
          <p className="urgence">En danger immédiat ? Appelez le <a href="tel:112">112</a>. Sans abri ce soir ? Appelez le <a href="tel:115">115</a>.</p>
        </aside>
      </div>
    </>
  )
}
