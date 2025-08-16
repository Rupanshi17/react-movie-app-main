import React, { useEffect, useState } from "react";
import Axios from "axios";
import styled from "styled-components";
import { TMDB_API_KEY } from "../App";

const Container = styled.div`
  display: flex;
  flex-direction: row;
  padding: 20px 30px;
  color: white;
  background: #111;
`;

const CoverImage = styled.img`
  object-fit: cover;
  height: 400px;
  border-radius: 10px;
`;

const InfoColumn = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 20px;
`;

const MovieTitle = styled.h1`
  margin: 0;
`;

function UpcomingMovieInfo({ movieId, onBack }) {
  const [movie, setMovie] = useState();

  useEffect(() => {
    const fetchMovie = async () => {
      const response = await Axios.get(
        `https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}&language=en-US`
      );
      setMovie(response.data);
    };
    fetchMovie();
  }, [movieId]);

  if (!movie) return <p style={{ color: "white" }}>Loading...</p>;

  return (
    <Container>
      <CoverImage
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <InfoColumn>
        <MovieTitle>{movie.title}</MovieTitle>
        <p><strong>Release:</strong> {movie.release_date}</p>
        <p><strong>Genres:</strong> {movie.genres.map((g) => g.name).join(", ")}</p>
        <p><strong>Overview:</strong> {movie.overview}</p>
        <p><strong>Rating:</strong> ⭐ {movie.vote_average}</p>
        <button onClick={onBack}>⬅ Back</button>
      </InfoColumn>
    </Container>
  );
}

export default UpcomingMovieInfo;
