import React, { useEffect, useState } from "react";
import Axios from "axios";
import styled from "styled-components";
import { useNavigate } from "react-router-dom"; 

import { TMDB_API_KEY } from "../App";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  background: #111;
  min-height: 100vh;
  color: white;
`;

const MoviesList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 20px;
  justify-content: center;
`;

const MovieCard = styled.div`
  width: 200px;
  cursor: pointer;
  text-align: center;
`;

const Poster = styled.img`
  width: 100%;
  border-radius: 10px;
`;

function UpcomingMoviesPage({ onMovieSelect }) {
  const [movies, setMovies] = useState([]);
    const navigate = useNavigate();

  const fetchUpcomingMovies = async () => {
    try {
      const response = await Axios.get(
        `https://api.themoviedb.org/3/movie/upcoming?api_key=${TMDB_API_KEY}&language=en-US&page=1`
      );
      setMovies(response.data.results || []);
    } catch (err) {
      console.error("Error fetching upcoming movies:", err);
    }
  };

  useEffect(() => {
    fetchUpcomingMovies();
  }, []);

  return (
        <Container>
      <h1 style={{ padding: "20px" }}>🎬 Upcoming Movies</h1>
      <MoviesList>
        {movies.length ? (
          movies.map((movie) => (
            <MovieCard 
              key={movie.id} 
              onClick={() => navigate(`/upcoming/${movie.id}`)} // 👈 Navigate to detail page
            >
              <Poster
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />
              <h3>{movie.title}</h3>
              <small>{movie.release_date}</small>
            </MovieCard>
          ))
        ) : (
          <p>Loading upcoming movies...</p>
        )}
      </MoviesList>
    </Container>

  );
}

export default UpcomingMoviesPage;
