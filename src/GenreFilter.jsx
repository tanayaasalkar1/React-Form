import React from "react";
import "./GenreFilter.css";

function GenreFilter({ genres }) {
    function handleGenreClick(e) {
        console.log(e.target.value)
    }
  return (
    <div className="genre-filter">
      {genres.map((genre, index) => (
        <button key={index} onClick={(e)=>handleGenreClick(e)} value={genre}>
          {genre}
        </button>
      ))}
    </div>
  );
}

export default GenreFilter;