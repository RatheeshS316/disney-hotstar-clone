import { useState, useEffect } from "react";
import styled from "styled-components";
import axios from "axios";
import { Link } from "react-router-dom";

const Movies = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const category = ["now_playing", "popular", "top_rated", "upcoming"];

  useEffect(() => {
    const ApiCall = async () => {
      setLoading(true);
      setError(null);

      const options = {
        headers: {
          accept: "application/json",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMjNmOTU1YTlkMmY4ZjI0MTE2MTM5ZTdmZWI4Mzc3MyIsIm5iZiI6MTc1NjM1OTAyMy41MjYsInN1YiI6IjY4YWZlOTZmYmY1ZGI0ZjBkZWZhOTVlMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.gHcQ4hb2HiIZWOFE5Ld5tRDgSIxefY_K5c2Nx08Ukmc",
        },
      };

      try {
        const responses = await Promise.all(
          category.map((cat) =>
            axios.get(
              `https://api.themoviedb.org/3/movie/${cat}?language=en-US&page=1`,
              options
            )
          )
        );

        const allMovies = responses.flatMap((res) => res.data.results);
        setPosts(allMovies);
        setLoading(false);
      } catch (error) {
        console.error("API Error:", error);
        setError("Failed to load movies");
        setLoading(false);
      }
    };

    ApiCall();
  }, []);

  if (loading) {
    return (
      <Container>
        <h2>Loading movies...</h2>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <h2>Error: {error}</h2>
      </Container>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <Container>
        <h2>No movies available</h2>
      </Container>
    );
  }

  return (
    <>
      <Container>
        <h2>Recommended movies for you</h2>
        <Content>
          {posts.slice(0, 20).map((post) => (
            <Wrap key={post.id}>
              <Link to={`/detail/${post.id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${post.backdrop_path}`}
                  alt={post.title}
                />
              </Link>
            </Wrap>
          ))}
        </Content>
      </Container>

      <Container>
        <h2>Latest Releases</h2>
        <Content>
          {posts.slice(60, 80).map((post) => (
            <Wrap key={post.id}>
              <Link to={`/detail/${post.id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${post.backdrop_path}`}
                  alt={post.title}
                />
              </Link>
            </Wrap>
          ))}
        </Content>
      </Container>

      <Container>
        <h2>Action Movies</h2>
        <Content>
          {posts.slice(40, 60).map((post) => (
            <Wrap key={post.id}>
              <Link to={`/detail/${post.id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${post.backdrop_path}`}
                  alt={post.title}
                />
              </Link>
            </Wrap>
          ))}
        </Content>
      </Container>

      <Container style={{ marginBottom: "15px" }}>
        <h2>WatchList</h2>
        <Content>
          {posts.slice(20, 40).map((post) => (
            <Wrap key={post.id}>
              <Link to={`/detail/${post.id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${post.backdrop_path}`}
                  alt={post.title}
                />
              </Link>
            </Wrap>
          ))}
        </Content>
      </Container>
    </>
  );
};

export default Movies;


// ✅ Styled Components with Responsiveness
const Container = styled.div`
  margin-bottom: -10px;

  h2 {
    font-family: "poppins", sans-serif;
    font-size: 20px;
    margin: 10px 0 -10px 5px;
    color: white;
    font-weight: 600;

    /* ✅ Bigger font on TV / Desktop */
    @media (min-width: 1600px) {
      font-size: 28px;
    }

    /* ✅ Smaller on mobile */
    @media (max-width: 768px) {
      font-size: 16px;
    }
  }
`;

const Content = styled.div`
  display: flex;
  gap: 10px;
  padding: 0.75rem 20px;
  overflow-x: auto;
  overflow-y: visible;
  scroll-behavior: smooth;
  scrollbar-width: none; /* Firefox */

  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari */
  }
`;

const Wrap = styled.div`
  min-width: 160px;
  height: 240px;
  border-radius: 5px;
  flex-shrink: 0;
  cursor: pointer;
  transition: transform 250ms ease, border-color 250ms ease;
  margin: 15px 0 30px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  position: relative;
  transform-origin: center;
  z-index: 1;

  img {
    width: 160px;
    height: 240px;
    object-fit: cover;
    display: block;
    border-radius: 5px;
    box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.6);
  }

  &:hover {
    transform: scale(1.2);
    border-color: rgba(249, 249, 249, 0.9);
    z-index: 10;
    transition: all 0.3s ease;
    box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.6);
  }

  /* ✅ Responsive for Phones */
  @media (max-width: 768px) {
    min-width: 120px;
    height: 180px;

    img {
      width: 120px;
      height: 180px;
    }

    &:hover {
      transform: scale(1.1); /* smaller hover zoom on phone */
    }
  }

  /* ✅ Ultra small phones */
  @media (max-width: 480px) {
    min-width: 100px;
    height: 150px;

    img {
      width: 100px;
      height: 150px;
    }
  }

  /* ✅ Large TV screens */
  @media (min-width: 1600px) {
    min-width: 220px;
    height: 330px;

    img {
      width: 220px;
      height: 330px;
    }

    &:hover {
      transform: scale(1.25); /* bigger zoom for TV */
    }
  }
`;
