

import { useState } from "react"
import MovieSummary from "../components/MovieSummary"

function MovieList({ moviesArr, onDelete }) {

    const [searchMovieByTitle, setSearchMovieByTitle] = useState("")

    const filteredMovies = moviesArr.filter((movie) => {
        return movie.title.toLowerCase().includes(searchMovieByTitle.toLocaleLowerCase())
    })

    return (
        <>
            <input
                type="text"
                placeholder="Search by title..."
                value={searchMovieByTitle}
                onChange={(e) => setSearchMovieByTitle(e.target.value)}
            />

            {filteredMovies.length === 0 && (
                <p>No movies found for "{searchMovieByTitle}"</p>
            )}

            {filteredMovies.map((movieObj) => {
                return (
                    <MovieSummary
                        movieDetails={movieObj}
                        key={movieObj.id}
                        deleteMovie={onDelete}
                    />
                )
            })}
        </>
    )
}

export default MovieList