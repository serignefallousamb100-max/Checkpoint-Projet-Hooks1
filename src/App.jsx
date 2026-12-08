import { useEffect, useState } from 'react'
import CarteCinema from './components/CarteCinema.jsx'
import Filtrer from './components/Filtrer.jsx'
import ListeFilms from './components/ListeFilms.jsx'
import MovieForm from './components/MovieForm.jsx'
import './App.css'

const STORAGE_KEY = 'cineclub-films'

const filmsExemple = [
  {
    id: 1,
    title: 'Inception',
    description: 'Un voleur s’introduit dans les rêves pour y implanter une idée.',
    posterUrl:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=85',
    rating: 5,
  },
  {
    id: 2,
    title: 'Interstellar',
    description: 'Une équipe traverse les étoiles à la recherche d’un nouvel espoir.',
    posterUrl:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=85',
    rating: 5,
  },
  {
    id: 3,
    title: 'Le Voyage de Chihiro',
    description: 'Une jeune fille découvre un monde mystérieux peuplé d’esprits.',
    posterUrl:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=85',
    rating: 4,
  },
  {
    id: 4,
    title: 'La La Land',
    description: 'À Los Angeles, deux artistes poursuivent leurs rêves et se rencontrent.',
    posterUrl:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=85',
    rating: 4,
  },
]

function App() {
  const [films, setFilms] = useState(null)
  const [titreFiltre, setTitreFiltre] = useState('')
  const [noteFiltre, setNoteFiltre] = useState('')
  const [filmEnEdition, setFilmEnEdition] = useState(null)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    try {
      const filmsEnregistres = window.localStorage.getItem(STORAGE_KEY)
      setFilms(filmsEnregistres ? JSON.parse(filmsEnregistres) : filmsExemple)
    } catch {
      setErreur('Impossible de lire les films enregistrés sur cet appareil.')
      setFilms([])
    }
  }, [])

  useEffect(() => {
    if (films === null) return

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(films))
    } catch {
      setErreur('La sauvegarde locale a échoué. Vérifiez l’espace disponible.')
    }
  }, [films])

  function enregistrerFilm(donneesFilm) {
    if (filmEnEdition) {
      setFilms((liste) =>
        liste.map((film) =>
          film.id === filmEnEdition.id ? { ...donneesFilm, id: film.id } : film,
        ),
      )
      setFilmEnEdition(null)
      return
    }

    setFilms((liste) => {
      let id = Date.now()
      while (liste.some((film) => film.id === id)) id += 1
      return [...liste, { ...donneesFilm, id }]
    })
  }

  function supprimerFilm(id) {
    setFilms((liste) => liste.filter((film) => film.id !== id))
    if (filmEnEdition?.id === id) setFilmEnEdition(null)
  }

  const filmsFiltres = (films ?? []).filter((film) => {
    const correspondAuTitre = film.title
      .toLocaleLowerCase('fr')
      .includes(titreFiltre.trim().toLocaleLowerCase('fr'))
    const correspondALaNote = !noteFiltre || film.rating >= Number(noteFiltre)

    return correspondAuTitre && correspondALaNote
  })

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Cinéclub, accueil">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>cinéclub<span className="brand-dot">.</span></span>
        </a>
        <span className="topbar-note"><span className="status-dot" /><h2>SAMAY FILMS</h2></span>
      </header>

      <main>
        <section className="intro">
          <p className="eyebrow"><span /> LE CINÉMA AU QUOTIDIEN</p>
          <h1>Les films qui<br /><em>restent</em> avec vous.</h1>
          <p className="intro-copy">
            Gardez une trace de vos coups de cœur, retrouvez vos classiques et composez
            votre collection idéale.
          </p>
          <div className="intro-rule"><span>✳</span></div>
        </section>

        <section className="collection" aria-label="Ma collection de films">
          <div className="collection-heading">
            <div>
              <p className="eyebrow">VOTRE SÉLECTION</p>
              <h2>La collection <span>personnelle</span></h2>
            </div>
            <span className="film-count">
              <strong>{films?.length ?? '—'}</strong> FILM{films?.length === 1 ? '' : 'S'}
            </span>
          </div>

          <div className="collection-layout">
            <aside className="sidebar">
              <MovieForm
                film={filmEnEdition}
                onSubmit={enregistrerFilm}
                onCancel={() => setFilmEnEdition(null)}
              />
              <Filtrer
                titre={titreFiltre}
                note={noteFiltre}
                onTitreChange={setTitreFiltre}
                onNoteChange={setNoteFiltre}
              />
              <p className="sidebar-caption">UN BON FILM, ÇA SE PARTAGE.</p>
            </aside>

            <div className="films-area">
              {erreur && <p className="error-message" role="alert">{erreur}</p>}
              <div className="results-line">
                <span>{filmsFiltres.length} {filmsFiltres.length === 1 ? 'FILM' : 'FILMS'}</span>
                {(titreFiltre || noteFiltre) && (
                  <button
                    className="clear-filters"
                    type="button"
                    onClick={() => {
                      setTitreFiltre('')
                      setNoteFiltre('')
                    }}
                  >
                    Effacer les filtres ×
                  </button>
                )}
              </div>
              <ListeFilms
                films={filmsFiltres}
                aDesFiltres={Boolean(titreFiltre || noteFiltre)}
                onEditer={setFilmEnEdition}
                onSupprimer={supprimerFilm}
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>CINÉCLUB <span className="brand-dot">©</span> 2026</span>
        <span>Checkpoint Hooks 1</span>
      </footer>
    </div>
  )
}

export default App
