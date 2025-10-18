import './index.css'

const MovieCard = ({movie: {title, vote_average, poster_path, release_date, original_language}}) => {
    return(
        //get movie image
        <div className="movie-card">
            <img src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : '/no-movie.png'} alt={title} />

            <div className="mt-4">
                <h3 className="text-white">{title}</h3>

                <div className="content">
                    <p className="text-white">👍 {vote_average ? vote_average.toFixed(1) : "N/A"}</p>
                </div>
                <p className="lang text-white pl-4 pb-4">{original_language} {release_date ? release_date.split('-')[0] : 'N/A'}</p>
            </div>
        </div>
    )
}

export default MovieCard