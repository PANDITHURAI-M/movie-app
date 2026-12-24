import React, { useState, useEffect } from "react";
import MovieCard from "./MovieCard";
import Header from "./Header";
import Loading from "./Loading";
import { WatchListContext } from "../context/WatchListContext";
// const{watchList,toggleWatchList}=useContext(WatchListContext);
const Home = () => {
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  let url = `https://api.themoviedb.org/3/movie/popular?language=en-US&page=${page}`;
  let searchUrl = `https://api.themoviedb.org/3/search/movie?query=${search}`;
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4Zjk1NDI2NDE1Yzg2Y2U0MjNiN2YzNWRhNmUyNGEzMiIsIm5iZiI6MTc5ODAyNzA5Ni43ODgsInN1YiI6IjZiMmJiNzU4YzU2NzJhOWNiOWI0NTIyNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.gRdBEMOyBydSkyj25wq0tDgYijD7LGYl5s0CgBpj2bk",
    },
  };
  const [movieList, setMovieList] = useState([]);
  // This use effect is to prevent api call for every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  // this useEffect is for cache / api call
  useEffect(() => {
    const CACHE_KEY = `moviesList_page_${page}`;
    let cachedData = sessionStorage.getItem(CACHE_KEY);
    console.log("Cache page  ", CACHE_KEY);
    const CACHE_DURATION = 5 * 60 * 1000;

    if (cachedData) {
      let parsedCache = JSON.parse(cachedData);
      let currentTime = Date.now();
      let cachedTime = parsedCache.timestamp;
      console.log("currentTime",currentTime);
      console.log("cachedTime",cachedTime);
      console.log("Parsed Cache",parsedCache);

      if (currentTime - cachedTime < CACHE_DURATION) {
        setMovieList(parsedCache.data);
        console.log("cachedData found for page ",page);
        return;
      }
      console.log("Cache Expire");
    }
    setIsLoading(true);

    console.log("API Call");

    if (debouncedSearch) {
      url = searchUrl;
      // fetch(searchUrl,options)
      // .then((res)=>{
      //   if(!res.ok){
      //     throw new Error(`Http Error ${res.status}`)
      //   }
      //   return res.json()
      // }).then((data)=>{
      //   const result = data.results;
      //   console.log("Search result",result);
      //   setMovieList(result)
      // })
    }

    fetch(url, options)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Http Error: ${res.status} `);
        }
        return res.json();
      })
      .then((data) => {
        const result = data.results;
        console.log("Fetched Data ", result);
        setMovieList(result);
        // console.log("JSON.stringify", JSON.stringify(result));

        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            data: result,
            timestamp: Date.now(),
          }),
        );
      })
      .finally(() => setIsLoading(false));
  }, [page, debouncedSearch]);
  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      <Header />
      <div className="p-4 pt-16">
        <input
          type="text"
          placeholder="Search Movies..."
          onChange={(e) => setSearch(e.target.value)}
          className="z-20 p-2 w-3/4 md:w-1/2 border rounded border-gray-700 bg-gray-900 bg-opacity-60 backdrop-blur-md
        text-white fixed top-16 left-1/2 transform -translate-x-1/2"
        />
        <div className="movie-container">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
            {movieList.map((movie, idx) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
          </div>
        </div>
        <div className="pagination-container flex justify-between p-2">
          <button
            disabled={page == 1}
            className="bg-gray-500 text-white p-2 rounded-md hover:bg-slate-800"
            onClick={() => {
              if (page == 1) {
                return;
              }
              setPage((prev) => prev - 1);
            }}
          >
            PREV
          </button>
          <button
            className="bg-gray-500 text-white p-2 rounded-md hover:bg-gray-800"
            onClick={() => {
              if (page == 0) {
                return;
              }
              setPage((prev) => prev + 1);
            }}
          >
            NEXT
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;
