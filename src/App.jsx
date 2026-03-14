import { useState } from "react"
import Footer from "./components/Footer"
import Header from "./components/Header"
import MovieList from "./pages/MovieList"
import movies from "./data/movies.json"
import { Route, Routes } from "react-router-dom"
import About from "./pages/About"
import Contact from "./pages/Contact"
import MovieDetails from "./pages/MovieDetails"
import AddMovie from "./pages/Addmovie"


function App() {

  const [movieToDisplay, setMovieToDisplay] = useState(movies)


  const createMovie = (newMovieDetails) => {
    // find the id of the new movie
    const movieIds = movieToDisplay.map((movieObj) => {
      return movieObj.id;
    })

    const maxId = Math.max(...movieIds)
    const nextId = maxId + 1

    const newMovieWithId = {
      ...newMovieDetails,
      id: nextId,
    }

    // prepare an array with the new list of movies
    const newList = [newMovieWithId, ...movieToDisplay]

    // update the list of movies
    setMovieToDisplay(newList)

  }

  const deleteMovies = (movieId) => {
    // get the new list of movies ...
    const filteredMovie = movieToDisplay.filter((movie) => {
      return movie.id !== movieId
    })

    // update state..
    setMovieToDisplay(filteredMovie)
  }

  return (
    <>
      <Header numberOfMovies={movieToDisplay.length}></Header>


      <Routes>
        <Route path="/" element={<MovieList moviesArr={movieToDisplay} onDelete={deleteMovies} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/create" element={<AddMovie onCreate ={createMovie} />} />
        <Route path="/movies/:movieId" element={<MovieDetails moviesArr={movieToDisplay} />} />
        <Route path="*" element={<h1>Page not found</h1>} />
      </Routes>




      <Footer></Footer>

    </>
  )
}

export default App
