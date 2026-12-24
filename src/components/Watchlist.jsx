import React, { useContext, useState, useEffect } from "react";
import Header from "./Header";
import GenreFilter from "./GenreFilter";
import MovieCard from "./MovieCard";
import { WatchListContext } from "../context/WatchListContext";
const Watchlist = () => {
  const { watchList, genreList } = useContext(WatchListContext);
  const [search, setSearch] = useState("");
  const [selectedGenre,setSelectedGenre] = useState();
  const filteredMovies = watchList.filter((movie) => {
    return movie.title.toLowerCase().includes(search.toLowerCase());
  }).filter(movie=>{
    return (!selectedGenre || movie.genre_ids.includes(Number(selectedGenre)));
  })
  return (
    <div>
      <Header />
      <input
        onChange={(e) => setSearch(e.target.value)}
        type="text"
        placeholder="Search Movies..."
        className="z-20 p-2 w-3/4 md:w-1/2 border rounded border-gray-700 bg-gray-900 bg-opacity-60 backdrop-blur-md
      text-white fixed top-16 left-1/2 transform -translate-x-1/2"
      />
      <div className="mt-16 flex justify-center">
        <GenreFilter genreList={genreList} setSelectedGenre={setSelectedGenre} />
      </div>
      <div className="movie-container">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
          {filteredMovies.map((movie, idx) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Watchlist;
