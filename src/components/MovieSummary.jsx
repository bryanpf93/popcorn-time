import { Link } from "react-router-dom"

function MovieSummary({ movieDetails, deleteMovie }) {
    return (
        <div key={movieDetails.id} className="card">
            <h3>{movieDetails.title}</h3>
            {movieDetails.imgURL && <img src={movieDetails.imgURL} alt="Movie poster" />}

            <p>Rating: {movieDetails.rating}</p>
            <div>
                <button onClick={() => deleteMovie(movieDetails.id)}>Delete this movie</button>
                <Link to={`/movies/${movieDetails.id}`}>
                    <button>More Details</button>
                </Link>
            </div>

        </div>
    )
}

export default MovieSummary