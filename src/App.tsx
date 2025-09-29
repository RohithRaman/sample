// import { useState } from 'react'
import { useEffect, useState } from 'react';
import MovieCard from './MovieCard';
import './App.css'
import searchIcon from './assets/searchIcon1.svg'

// 76e5743a

const API_URL = 'http://www.omdbapi.com?apikey=76e5743a';



// const movie1 = {
//   "Title": "Reign of Judges: Title of Liberty - Concept Short",
//   "Year": "2018",
//   "imdbID": "tt4275958",
//   "Type": "movie",
//   "Poster": "https://m.media-amazon.com/images/M/MV5BYWM0MDI1ZmItZTYzNi00ZWVlLTg5MTctNzllNjY2ZTI3NDhhXkEyXkFqcGdeQXVyNDk5MjA2MQ@@._V1_SX300.jpg"
// }

function App() {

  const[movies, setMovies] = useState([]);
  const[searchTerm, setSearchTerm] = useState<string>("");

  // const searchMovies = async (title: string) => {
  //   const response = await fetch(`${API_URL}&s=${title}`);
  //   const data = await response.json();

  //   console.log(data.Search);
  //   setMovies(data.Search)
  // } 

  const searchMovies = async (title: string = "") => {
    try {
      const query = title.trim() ? `${API_URL}&s=${title}` : `${API_URL}&s=Year:2022`;
      const response = await fetch(query);
      const data = await response.json();

      if (data.Search) {
        setMovies(data.Search);
      } else {
        setMovies([]); // Clear results if no movies found
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };


  useEffect(() => {
    searchMovies(searchTerm);
  })

  return (
    <div className='app'>
      <h1>Movie</h1>
      <div className='search'>
        <input 
          placeholder='Search ....'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          />
        <img 
          src= {searchIcon}
          alt='search'
          onClick={() => searchMovies(searchTerm)}
          />
      </div>
      
      {
        movies?.length > 0 
        ? (
          <div className='container'>
            {movies.map((movie) => (<MovieCard movie={movie}/>))}
          </div>
        ) : (
          <div className='empty'>
            <h1>No Movie Found</h1>
          </div>
        )
      }

      
    </div>
  )
}

export default App
