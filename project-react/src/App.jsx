import { useState, useEffect } from "react"
import {useDebounce} from "react-use"
import Search from "./search"
import Spinner from "./spinner";
import MovieCard from "./moviecard";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

function App() {
const [searchTerm, setsearch] = useState("");
const [errormessage, seterror] = useState("");
const [movielist, setmovielist] = useState([]);
const [isloading, setisloading] = useState(false);
const [DebounceSearchTerm, setDebounceSearchTerm] = useState("")

//prevent multiply keystroke apis
//make it api call when use stops typing for 500ms
useDebounce(() => setDebounceSearchTerm(searchTerm), 800, [searchTerm])

//function to get movies
const fetchMovies = async (query = "") => {
  setisloading(true)
  seterror("")
  try {
    const endpoint = query ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}` : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`
    const response = await fetch(endpoint, API_OPTIONS)   //getting the movies

    //if fetch failed
    if(!response.ok) {
      throw new Error('failed to fetch movies');
    }
    const data = await response.json();
    if (data.Response === "false") {
      seterror(data.Error || "failed to fetch movies");
      setmovielist([])
      return
    }
    setmovielist(data.results || [])  //load movies
  } catch (error) {
    console.log(`error fetching movies: ${error}`);
    seterror("error fetching movies, please try again later.")
  } finally {
    setisloading(false)
  }
}

//run fetch function when rendering
useEffect(() => {
  fetchMovies(DebounceSearchTerm);
}, [DebounceSearchTerm]);

  return (
    <>
    <main>
        <div className="pattern">
            <div className="wrapper">
                <header>
                    <img src="./hero.png" alt="hero banner" />
                    <h1>find <span className="text-gradient">Movies</span> you will like</h1>
                    <Search searchTerm={searchTerm} setsearch={setsearch}/>
                </header>
                <section className="all-movies">
                  <h2>all movies</h2>

                  {isloading ? (
                    <Spinner/>
                  ) : errormessage ? (
                    <p className="text-red-500">{errormessage}</p>
                  ) : (
                    <ul>
                      {movielist.map((movie) => (
                        <MovieCard key={movie.id} movie={movie}/>
                      ))}
                    </ul>
                  )}
                </section>
            </div>
        </div>
    </main>
    </>
  )
}

export default App
