import CarteCinema from './CarteCinema.jsx'

function ListeFilms({ films, aDesFiltres, onEditer, onSupprimer }) {
  if (films.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">✳</span>
        <h3>{aDesFiltres ? 'Aucun film trouvé' : 'La séance est à vous.'}</h3>
        <p>
          {aDesFiltres
            ? 'Essayez un autre titre ou une note différente.'
            : 'Ajoutez un film avec le formulaire pour commencer votre collection.'}
        </p>
      </div>
    )
  }

  return (
    <div className="movie-grid">
      {films.map((film) => (
        <CarteCinema
          key={film.id}
          film={film}
          onEditer={onEditer}
          onSupprimer={onSupprimer}
        />
      ))}
    </div>
  )
}

export default ListeFilms;
