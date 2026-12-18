import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export function usePage(titre, description) {
  useEffect(() => {
    document.title = titre
    document.querySelector('meta[name=description]')?.setAttribute('content', description)
  }, [titre, description])
}

// Les rayons dorés du logo, autour d'une photo ronde.
export function PhotoRayons({ src, alt, position }) {
  return (
    <div className="rayons">
      <svg viewBox="-250 -250 500 500" aria-hidden="true">
        {Array.from({ length: 72 }, (_, i) => (
          <line key={i} x1="0" y1="-212" x2="0" y2={i % 2 ? -228 : -244} pathLength="1"
            transform={`rotate(${i * 5})`} style={{ animationDelay: `${i * 12}ms` }} />
        ))}
      </svg>
      <img src={src} alt={alt} style={{ objectPosition: position }} />
    </div>
  )
}

const aile = 'M512 265C498 245 510 233 530 236C560 240 575 258 610 256C645 254 668 235 682 216M685 246q-6 14-20 14M674 278q-10 11-26 7M660 305q-12 7-27 1M634 329q-13 1-20-9M607 333q-11-3-14-14M578 331q-12-6-15-14M542 307q-10-5-13-11'

export function Aile({ gauche }) {
  return (
    <svg className={gauche ? 'aile aile-gauche' : 'aile'} viewBox="496 208 198 134" aria-hidden="true">
      <path d={aile} />
    </svg>
  )
}

export function Appel({ titre, children }) {
  return (
    <section className="appel">
      <div className="cadre appel-ligne">
        <Aile gauche />
        <div>
          <h2>{titre}</h2>
          <div className="boutons">{children}</div>
        </div>
        <Aile />
      </div>
    </section>
  )
}

export const Bouton = ({ clair, ...props }) => <Link className={clair ? 'bouton clair' : 'bouton'} {...props} />

export function Titre({ titre, children }) {
  return (
    <div className="titre-page">
      <div className="cadre">
        <h1>{titre}</h1>
        {children && <p className="chapo">{children}</p>}
      </div>
    </div>
  )
}
