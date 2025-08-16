import React, { useState, useEffect } from "react";
import Axios from "axios";
import styled from "styled-components";
import MovieComponent from "./components/MovieComponent";
import MovieInfoComponent from "./components/MovieInfoComponent";
import UpcomingMoviesPage from "./components/UpcomingMoviesPage";
import UpcomingMovieInfo from "./components/UpcomingMovieInfo";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import UpcomingMovieInfoWrapper from "./components/UpcomingMovieInfoWrapper";
import TopRatedMoviesPage from "./components/TopRatedMoviesPage";


export const API_KEY = "a9118a3a";
export const TMDB_API_KEY = "33cc7699bd2265245329b6a66db3b25b";



const Container = styled.div`
  display: flex;
  flex-direction: column;
`;
const AppName = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`;
const Header = styled.div`
  background-color: black;
  color: white;
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  align-items: center;
  padding: 10px;
  font-size: 25px;
  font-weight: bold;
  box-shadow: 0 3px 6px 0 #555;
`;
const SearchBox = styled.div`
  display: flex;
  flex-direction: row;
  padding: 10px 10px;
  border-radius: 6px;
  margin-left: 20px;
  width: 50%;
  background-color: white;
`;
const SearchIcon = styled.img`
  width: 32px;
  height: 32px;
`;
const MovieImage = styled.img`
  width: 48px;
  height: 48px;
  margin: 15px;
`;
const SearchInput = styled.input`
  color: black;
  font-size: 16px;
  font-weight: bold;
  border: none;
  outline: none;
  margin-left: 15px;
`;
const MovieListContainer = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  padding: 30px;
  gap: 25px;
  justify-content: space-evenly;;
`;
const Placeholder = styled.img`
  width: 120px;
  height: 120px;
  margin: 150px;
  opacity: 50%;
`;


function App() {
  const [searchQuery, updateSearchQuery] = useState("");
  const [movieList, updateMovieList] = useState([]);
  const [selectedMovie, onMovieSelect] = useState();
  const [timeoutId, updateTimeoutId] = useState();
  // const [upcomingMovieId, setUpcomingMovieId] = useState();

  // 🎬 Some random keywords to fetch movies
  const randomKeywords = [
    "Avengers",
    "Batman",
    "Harry Potter",
    "Iron Man",
    "Spider Man",
    "Matrix",
    "Frozen",
    "Star Wars",
    "Inception",
    "Titanic"
  ];

  // 🔹 Fetch movies from API
  const fetchData = async (searchString) => {
    const response = await Axios.get(
      `https://www.omdbapi.com/?s=${searchString}&apikey=${API_KEY}`
    );
    updateMovieList(response.data.Search || []);
  };

  // 🔹 On first render, load random movie list
  useEffect(() => {
    const randomWord =
      randomKeywords[Math.floor(Math.random() * randomKeywords.length)];
    fetchData(randomWord);
  }, []);

  const onTextChange = (e) => {
    onMovieSelect("");
    clearTimeout(timeoutId);
    updateSearchQuery(e.target.value);
    const timeout = setTimeout(() => fetchData(e.target.value), 500);
    updateTimeoutId(timeout);
  };

  return (
    <Router>
      <Container>
        <Header>
          <AppName>
            <MovieImage src="/react-movie-app/movie-icon.svg" />
            React Movie App
          </AppName>
          <nav>
            <Link to="/" style={{ color: "white", marginRight: "20px" }}>
              Home
            </Link>
            <Link to="/upcoming" style={{ color: "white", marginRight: "20px"  }}>
              Upcoming Movies
            </Link>
            <Link to="/top-rated" style={{ color: "white", marginRight: "20px"  }}>
              Top Rated Movies
            </Link>
          </nav>
          <SearchBox>
            <SearchIcon src="/react-movie-app/search-icon.svg" />
            <SearchInput
              placeholder="Search Movie"
              value={searchQuery}
              onChange={onTextChange}
            />
          </SearchBox>
        </Header>

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                {selectedMovie && (
                  <MovieInfoComponent
                    selectedMovie={selectedMovie}
                    onMovieSelect={onMovieSelect}
                  />
                )}
                <MovieListContainer>
                  {movieList?.length ? (
                    movieList.map((movie, index) => (
                      <MovieComponent
                        key={index}
                        movie={movie}
                        onMovieSelect={onMovieSelect}
                      />
                    ))
                  ) : (
                    <h2 style={{ color: "white", textAlign: "center" }}>
                      No Movies Found
                    </h2>
                  )}
                </MovieListContainer>
              </>
            }
          />

          {/* Upcoming Movies Page */}
          <Route path="/upcoming" element={<UpcomingMoviesPage />} />
          <Route path="/upcoming/:id" element={<UpcomingMovieInfoWrapper />} />
          <Route path="/top-rated" element={<TopRatedMoviesPage />} />
          <Route path="/top-rated/:id" element={<UpcomingMovieInfoWrapper />} />


        </Routes>
      </Container>
    </Router>
  );
}

export default App;