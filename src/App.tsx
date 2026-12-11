import { useEffect, useRef } from 'react'
import './App.css'

const images = {
  portrait: { file: '1.png'},
  cover: { file: '2.png'},
  modelingFeature: { file: '3.png'},
  modelingDetail: { file: '4.png'},
  modelOne: { file: '5.png'},
  modelTwo: { file: '6.png'},
  modelThree: { file: '7.png'},
  manga: { file: '9.png'},
  illustrationLeft: { file: '10.png'},
  illustrationRight: { file: '11.png'},
  contact: { file: '12.png'},
}

const artist = {
  firstName: 'Dailin',
  lastName: 'Zhong',
  email: 'doesntexist@fmail.com',
  phone: '(114) 514 1919',
  info: 'right',
}
const demos = [
  {
    id: 'lock-in',
    title: 'Lock In',
    url: 'https://midorujo-ui.github.io/Lock-In-/',
    description: 'a sketch of my distraction pattern',
  },
  {
    id: 'demo-2',
    title: 'Illusion',
    url: 'https://midorujo-ui.github.io/Illusion/',
    description: 'some color block illusion',
  },
  {
    id: 'demo-3',
    title: 'Banana Clock',
    url: 'https://midorujo-ui.github.io/Banana-Clock/',
    description: 'The banana clock. Remember to eat your banana',
  },
  // {
  //   id: 'demo-4',
  //   title: 'gmr',
  //   url: 'https://example.com/demo-4/',
  //   description: 'wekjf',
  // },
]

type ImageName = keyof typeof images
const artworkDirections: Record<ImageName, 'left' | 'right' | 'up' | 'down'> = {
  portrait: 'down',
  cover: 'right',
  modelingFeature: 'left',
  modelingDetail: 'right',
  modelOne: 'left',
  modelTwo: 'up',
  modelThree: 'right',
  manga: 'left',
  illustrationLeft: 'up',
  illustrationRight: 'right',
  contact: 'up',
}

function Artwork({
  name,
  className = '',
}: {
  name: ImageName
  className?: string
}) {
  const { file } = images[name]

  return (
    <div
      className={`artwork group overflow-hidden ${className}`}
      data-reveal={artworkDirections[name]}
      aria-hidden={file ? undefined : true}
    >
      {file && (
        <img
          src={`./images/${encodeURIComponent(file)}`}
          className="transition delay-50 duration-700 ease-in-out group-hover:scale-[1.2] group-hover:invert"
        />
      )}
    </div>
  )
}

export default function App() {
  const portfolioRef = useRef<HTMLElement>(null)

useEffect(() => {
  const portfolio = portfolioRef.current
  if (!portfolio || !('IntersectionObserver' in window)) return

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.15) {
          entry.target.classList.add('is-visible')
        } else if (!entry.isIntersecting) {
          entry.target.classList.remove('is-visible')
        }
      }
    },
    { threshold: [0, 0.15] },
  )

  portfolio.querySelectorAll('[data-reveal]').forEach((element) => {
    observer.observe(element)
  })

  portfolio.classList.add('reveal-ready')

  return () => {
    observer.disconnect()
    portfolio.classList.remove('reveal-ready')
  }
}, [])
  return (
    <main ref={portfolioRef} className="portfolio">
      <header className="hero">
        <div className="hero-intro">
          <div className="hero-identity">
            <Artwork name="portrait" className="portrait"/>
            <h1>{artist.firstName}<br />{artist.lastName}</h1>
            <p>3D &amp; 2D Artist, Manga Illustration</p>
          </div>
          <p className="hero-note">
            I create 3D assets in Blender, 2D illustrations in Procreate and
            ibisPaint
          </p>
        </div>
        <Artwork name="cover" className="cover" />
      </header>

      <div className="mx-auto grid w-[76%] gap-16 py-16">
  {demos.map(({ id, title, url, description }) => (
    <section
      key={id}
      aria-labelledby={`${id}-title`}
      className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-center gap-8"
    >
      <iframe
        src={url}
        title={`${title} sketch`}
        className="block aspect-video w-full border-0"
        loading="lazy"
        allowFullScreen
      />

      <div>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="mt-4">{description}</p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block underline"
        >
          Open in a new tab
        </a>
      </div>
    </section>
  ))}
</div>
       <section className="modeling" aria-labelledby="modeling-title">
        <div className="modeling-feature">
          <Artwork name="modelingFeature" />
          <div className="modeling-copy">
            <Artwork name="modelingDetail" className="modeling-detail" />
            <h2 id="modeling-title">3D Modeling</h2>
            <p>
            3D environments, characters,<br />
            poster design, modeling, rigging<br />
            and animation.
          </p>
          </div>
        </div>
        <div className="modeling-gallery">
          <Artwork name="modelOne" />
          <Artwork name="modelTwo" />
          <Artwork name="modelThree" />
        </div>
      </section>

      <div className="editorial">
        <section className="manga" aria-labelledby="manga-title">
          <Artwork name="manga" className="manga-art" />
          <div className="manga-copy">
            <h2 id="manga-title"  data-reveal="right">Manga</h2>
            <p  data-reveal="right">
              Short storytelling manga, monochrome<br />
              manga creation, and manga translation<br />
            </p>
          </div>
        </section>

        <section className="illustration" aria-labelledby="illustration-title">
          <div className="illustration-copy">
            <h2 id="illustration-title"  data-reveal="left">Illustration</h2>
            <p  data-reveal="left">Digital illustration</p>
          </div>
          <Artwork name="illustrationLeft" className="illustration-art-left" />
          <Artwork name="illustrationRight" className="illustration-art-right" />
        </section>
      </div>

      <footer className="contact" aria-labelledby="contact-title">
        <p className="signature"  data-reveal="down">{artist.firstName} {artist.lastName}</p>
        <h2 id="contact-title"  data-reveal="down">Work With Me</h2>
        <Artwork name="contact" className="contact-art" />
        <div className="contact-details">
          <span>{artist.info || 'some info'}</span>
          {artist.email ? (
            <a href={`mailto:${artist.email}`}>{artist.email}</a>
          ) : <span>email</span>}
          {artist.phone ? (
            <a href={`tel:${artist.phone.replace(/[^+0-9]/g, '')}`}>
              {artist.phone}
            </a>
          ) : <span>phone</span>}
        </div>
      </footer>
      
  </main>
  )
}