import React, { useContext } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { WatchListContext } from "../context/WatchListContext";

const MovieCard = ({ movie}) => {
  // console.log(movies);
  const{watchList,toggleWatchList}=useContext(WatchListContext)
  const inWatchList = watchList.some(m=> m.id === movie.id);

  return (
    <>
      {/* <div className="flex flex-wrap gap-5 p-12"> */}
      
          <div className="bg-gray-800 p-4 border border-gray-700 rounded-lg shadow-md text-white relative">
            <img
              src={`https://www.themoviedb.org/t/p/w1280/${movie.poster_path}`}
              alt={movie.title}
              loading="lazy"
              className="w-full h-80 object-contain rounded-sm"
            />
            <h3 className="text-lg font-bold mt-4">{movie.title}</h3>
            <p className="text-sm text-gray-400">{movie.release_date}</p>
            <button 
            onClick={()=>{
              toggleWatchList(movie)
            }}
            className="absolute top-2 right-2 text-red-500 text-xl">
              {inWatchList ? <FaHeart className="" /> : <FaRegHeart />}
            </button>
          </div>
    </>
  );
};

export default MovieCard;
