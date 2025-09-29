interface Movie {
    Title: string;
    Year: string;
    Poster: string;
    Type: string;
}

const MovieCard: React.FC<{ movie: Movie }> = ({ movie }) => {
    return (
        <div className="movie">
            <div>
                <p>{movie.Year}</p>
            </div><q></q>
            <div>
                <img
                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholer.com/400'}
                    alt={movie.Title} />
            </div>

            <div>
                <span>{movie.Type}</span>
                <h3>{movie.Title}</h3>
            </div>
        </div>
    );
}

export default MovieCard;