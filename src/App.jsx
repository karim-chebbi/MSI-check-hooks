import React, { useState } from "react";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import MovieList from "./components/MovieList";
import { moviesData } from "./Data";
import AddMovie from "./components/AddMovie";
import FilterMovie from "./components/FilterMovie";

const App = () => {
  // State to hold the list of movies
  const [movies, setMovies] = useState(moviesData);
  // State to hold the filter criteria
  const [filterTitle, setFilterTitle] = useState("");
  // State to hold the filter rating
  const [filterRate, setFilterRate] = useState(0);
  // Function to add a new movie to the list
  const add = (newMovie) => {
    setMovies([newMovie, ...movies]);
  };

  return (
    <div>
      <NavBar />
      <div className="flex flex-col gap-3 md:flex-row justify-between items-center px-24">
        <AddMovie add={add} />
        <FilterMovie
          setFilterTitle={setFilterTitle}
          setFilterRate={setFilterRate}
          filterTitle={filterTitle}
          filterRate={filterRate}
        />
      </div>
      <MovieList
        movies={movies}
        filterTitle={filterTitle}
        filterRate={filterRate}
      />
      <Footer />
    </div>
  );
};

export default App;
