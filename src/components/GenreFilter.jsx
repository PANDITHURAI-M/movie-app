import React, { useEffect, useState } from "react";

const GenreFilter = ({ genreList, setSelectedGenre }) => {
  return (
    <div>
      <select
        onChange={(e) => {
          console.log("Selected id : ", e.target.value);
          setSelectedGenre(e.target.value);
        }}
        className="bg-gray-900 p-2 mb-4 bg-opacity-60 backdrop-blur-md text-white rounded-sm"
      >
        <option value="">All Genre</option>
        {genreList.map((genre) => {
          return (
            <option value={genre.id} key={genre.id}>
              {genre.name}
            </option>
          );
        })}
      </select>
    </div>
  );
};

export default GenreFilter;
