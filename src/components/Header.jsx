import { NavLink } from "react-router-dom"
import "./Header.css"


function Header({ numberOfMovies }) {
    return (
        <div className="Header">
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/create">Add new movie</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/contact">Contact</NavLink>
            </nav>
            <header>
                <h1>Welcome to Popcorn-time</h1>
                <h2>NUMBERS OF MOVIES: {numberOfMovies}</h2>
            </header>
        </div>
    )
}

export default Header