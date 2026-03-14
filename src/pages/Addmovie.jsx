import { useState } from "react"
import { useNavigate } from "react-router-dom"

function AddMovie({onCreate}) {

    const [title, setTitle] = useState("")
    const [rating, setRating] = useState("")
    const [imageUrl, setimageUrl] = useState("")

    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        const newMovie = {
            title: title,
            rating: rating,
            imgURL: imageUrl
        }

        // invoke function in the parent component
        onCreate(newMovie)

        // redirect to the homepage
        navigate("/")
    }

    return (
        <section className="card">
            <h2>Create your own movie</h2>
            <form onSubmit={handleSubmit}>

                <label>
                    Title:
                    <input
                        type="text"
                        name="title"
                        placeholder="Put the title"
                        value={title}
                        onChange={(e) => { setTitle(e.target.value) }}
                    />
                </label>

                <label>
                    Rating:
                    <input
                        type="number"
                        name="rating"
                        placeholder="Put the rating"
                        value={rating}
                        min={1}
                        max={10}
                        onChange={(e) => { setRating(e.target.value) }}
                    />
                </label>

                <label>
                    Image:
                <input
                    type="url"
                    name="imageUrl"
                    placeholder="https://domain.com/image.jpg"
                    value={imageUrl}
                    onChange={(e) => { setimageUrl(e.target.value) }}
                />
                </label>
                <button type="submit">create</button>
            </form>
        </section>
    )
}

export default AddMovie