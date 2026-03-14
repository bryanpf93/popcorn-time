

import MovieSummary from "../components/MovieSummary"

function MovieList({moviesArr, onDelete}) {

    return (
        <>
            {moviesArr.map((movieObj) => {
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