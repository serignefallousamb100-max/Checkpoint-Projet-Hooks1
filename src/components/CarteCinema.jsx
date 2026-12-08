import { useState } from 'react'

function CarteCinema({ film, onEditer, onSupprimer }) {
  const [afficheIndisponible, setAfficheIndisponible] = useState(false)

  return (
    <article className="movie-card">
      <div className="poster-wrap">
        {afficheIndisponible ? (
          <div className="poster-fallback" aria-label="Affiche indisponible">
            <span>✳</span>
            <strong>{film.title}</strong>
          </div>
        ) : (
          <img
            className="movie-poster"
            src={film.posterUrl}
            alt={`Affiche du film ${film.title}`}
            onError={() => setAfficheIndisponible(true)}
          />
        )}
        <span className="poster-rating"><span>★</span> {film.rating}/5</span>
      </div>
      <div className="movie-info">
        <h3>{film.title}</h3>
        <p>{film.description}</p>
        <div className="card-actions">
          <button type="button" className="text-button" onClick={() => onEditer(film)}>
            Modifier <span aria-hidden="true">↗</span>
          </button>
          <button
            type="button"
            className="delete-button"
            onClick={() => onSupprimer(film.id)}
            aria-label={`Supprimer ${film.title}`}
          >
            Supprimer
          </button>
        </div>
      </div>
    </article>
  )
}

export default CarteCinema
