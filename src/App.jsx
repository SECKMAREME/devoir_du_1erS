import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Accueil from './pages/Accueil.jsx'
import Films from './pages/Films.jsx'
import AjouterFilm from './pages/AjouterFilm.jsx'
import Favoris from './pages/Favoris.jsx'

const filmsregardes = [
  { id: 1, titre: 'Inception', realisateur: 'Christopher Nolan', annee: 2010, genre: 'Science-fiction', note: 9, image: "https://placehold.co/300x400?text=Inception" , favori: false },
  { id: 2, titre: 'Titanic', realisateur: 'James Cameron', annee: 1997, genre: 'Romance', note: 8, image:  "https://placehold.co/300x400?text=Titanic" , favori: false },
  { id: 3, titre: 'Avatar', realisateur: 'James Cameron', annee: 2009, genre: 'Science-fiction', note: 9, image:  "https://placehold.co/300x400?text=Avatar" , favori: false },
  { id: 4, titre: 'The Dark Knight', realisateur: 'Christopher Nolan', annee: 2008, genre: 'Action', note: 10, image:  "https://placehold.co/300x400?text=Dark+Knight" , favori: false },
  { id: 5, titre: 'Interstellar', realisateur: 'Christopher Nolan', annee: 2014, genre: 'Science-fiction', note: 9, image:  "https://placehold.co/300x400?text=Gladiator", favori: false },
]

export default function App() {
  const [films, setFilms] = useState(filmsregardes)
  const ajouterFilm = (film) =>
    setFilms([...films, { ...film, id: Date.now(), favori: false }])
  const basculerFavori = (id) =>
    setFilms(films.map((f) => (f.id === id ? { ...f, favori: !f.favori } : f)))

  const favoris = films.filter((f) => f.favori)
  const actions = {onFavori: basculerFavori}

  return (
    <div>
      <Navbar nbFavoris={favoris.length} />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil nbFilms={films.length} />} />
          <Route path="/films" element={<Films films={films} {...actions} />} />
          <Route path="/ajouter" element={<AjouterFilm onAjouter={ajouterFilm} />} />
          <Route path="/favoris" element={<Favoris films={favoris} {...actions} />} />
        </Routes>
      </main>
      <footer className="text-center text-muted small py-3 border-top bg-white">
        CINÉ+ — Exercice de pratique React JS
      </footer>
   </div>
  );
}
