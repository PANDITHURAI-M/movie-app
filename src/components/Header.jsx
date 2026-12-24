import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { WatchListContext } from "../context/WatchListContext";

const Header = () => {
  const { watchList } = useContext(WatchListContext);
  const navigator = useNavigate();
  const handleWatchList = () => {
    navigator("/watchlist");
  };
  const handleHomeClick = () => {
    navigator("/");
  };
  return (
    <div className="bg-gray-700 h-15 p-3 sticky top-0 z-50 flex items-center justify-between">
      <h1
        className="text-white text-3xl font-bold cursor-pointer"
        onClick={handleHomeClick}
      >
        Movies
      </h1>
      <h1
        className="text-white text-3xl font-bold cursor-pointer"
        onClick={handleWatchList}
      >
        Watchlist({watchList.length})
      </h1>
    </div>
  );
};

export default Header;
