import { createContext, useState , useEffect } from "react";

export const WatchListContext = createContext();

export const WatchListProvider = ({ children }) => {
  const [watchList, setWatchList] = useState([]);
      console.log("Watch list",watchList)
  const toggleWatchList = (movie) => {
    console.log("toggle function called");
    
    const index = watchList.findIndex((m) => m.id === movie.id);
    if (index == -1) {
      setWatchList([...watchList, movie]);
    } else {
      setWatchList([
        ...watchList.slice(0, index),
        ...watchList.slice(index + 1),
      ]);
    }
  };
  const url = "https://api.themoviedb.org/3/genre/movie/list?language=en";

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4Zjk1NDI2NDE1Yzg2Y2U0MjNiN2YzNWRhNmUyNGEzMiIsIm5iZiI6MTc5ODAyNzA5Ni43ODgsInN1YiI6IjZiMmJiNzU4YzU2NzJhOWNiOWI0NTIyNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.gRdBEMOyBydSkyj25wq0tDgYijD7LGYl5s0CgBpj2bk",
    },
  };
  const CACHE_GENRE = "genrelist";
  const [genreList, setGenreList] = useState([]);
  useEffect(() => {
    let cachedData = sessionStorage.getItem(CACHE_GENRE);
    if (cachedData) {
      // console.log("Cachec Data ",cachedData);
      
      console.log(JSON.parse(cachedData));
      
      const parsedCache = JSON.parse(cachedData);
      console.log("Genre cache found ", parsedCache);
      setGenreList(parsedCache);
      return;
    }
    fetch(url, options)
      .then((res) => {
        if (!res.status) {
          throw new Error(`Http Error ${res.error}`);
        }
        console.log("Result",res);
        return   res.json();
      })
      .then((data) => {
        const genreResult = data.genres;
        console.log("Fetched Genre data ", genreResult);
        setGenreList(genreResult || [])
        sessionStorage.setItem(CACHE_GENRE,JSON.stringify(genreResult))
      })
      .catch((error) => console.log("error", error));
  }, []);
  fetch(url, options);
  return (
    <WatchListContext.Provider value={{ watchList, toggleWatchList , genreList }}>
      {children}
    </WatchListContext.Provider>
  );
};
