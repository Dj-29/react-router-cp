import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <div style={{ width: "200px", textAlign: "center" }}>
      <Link
        to={`/movie/${movie.id}`}
        style={{ textDecoration: "none", color: "black" }}
      >
        <img
          src={movie.posterURL}
          alt=""
          style={{ width: "100%", borderRadius: "10px" }}
        />
        <h3>{movie.title}</h3>
      </Link>
    </div>
  );
};

export default MovieCard;
