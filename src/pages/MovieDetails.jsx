import { Link, useParams } from "react-router-dom"

function MovieDetails({ moviesArr }) {

    const { movieId } = useParams()

    const movie = moviesArr.find((movieObj) => {
        return movieObj.id === parseInt(movieId)
    })

    return (
        <>
            <h1>Displaying details for movie... {movieId}</h1>
            {movie.imgURL && <img src={movie.imgURL} alt="Movie poster" />}
            <h2>{movie.title}</h2>
            <h2>{movie.year}</h2>

            <p>
                <Link to="/" className="btn btn-primary">Back</Link>
            </p>
        </>
    )
}


export default MovieDetails