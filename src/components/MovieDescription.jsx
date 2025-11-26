import React from "react";
import { useParams, Link } from "react-router-dom";

const MovieDescription = ({ movies }) => {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id));

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.title}</h1>
      <p style={{ maxWidth: "600px" }}>{movie.description}</p>

      <h2>Trailer</h2>
      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title="YouTube trailer"
        frameBorder="0"
        allowFullScreen
      ></iframe>

      <br />
      <br />

      <Link to="/">
        <button style={{ padding: "10px 20px", cursor: "pointer" }}>
          Back to Home
        </button>
      </Link>
    </div>
  );
};

export default MovieDescription;
