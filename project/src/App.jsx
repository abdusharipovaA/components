
import "./App.css";
import Welcome from "./components/Welcome";
import MovieCard from "./components/MovieCard";
import MovieCard from "./MovieCard";

const moviesData = [
{
id: 1,
title: "Lorem",
year: 1985,
image: "https://m.media-amazon.com/images/M/MV5BMTQ0NzQ5NzYzMV5BMl5BanBnXkFtZTcwOTQ2NjQzNw@@._V1_.jpg",
},
{
id: 2,
title: "Joshua",
year: 2020,
image: "https://m.media-amazon.com/images/M/MV5BZjU1ZTI4MzEtYmU4OS00N2Y2LTg4ZTItODQxZWM2Y2Q5ZGUxXkEyXkFqcGdeQXVyODkzNTgxMDg@._V1_.jpg",
},
{
id: 3,
title: "Alemdar",
year: 2005,
image: "https://m.media-amazon.com/images/M/MV5BMjAyNjY2OTc2NV5BMl5BanBnXkFtZTgwNzY5NzY3MDE@._V1_.jpg",
},
{
id: 4,
title: "Polat",
year: 1995,
image: "https://m.media-amazon.com/images/M/MV5BZjU1ZTI4MzEtYmU4OS00N2Y2LTg4ZTItODQxZWM2Y2Q5ZGUxXkEyXkFqcGdeQXVyODkzNTgxMDg@._V1_.jpg",
},
];


export default function App() {
const [search, setSearch] = useState("");


const filteredMovies = moviesData.filter((movie) =>
movie.title.toLowerCase().includes(search.toLowerCase())
);


return (
<div className="app">
<header className="header">Movies Search Engine</header>


<div className="search-box">
<input
type="text"
placeholder="Write..."
value={search}
onChange={(e) => setSearch(e.target.value)}
/>
<button>Search</button>
</div>


<div className="movies-grid">
{filteredMovies.map((movie) => (
<MovieCard key={movie.id} movie={movie} />
))}
</div>
</div>
);
}
