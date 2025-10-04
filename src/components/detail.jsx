import React, { useEffect, useState } from "react";
import styled from "styled-components";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import Playbutton1 from "/images/play-icon-black.png";
import Playbutton2 from "/images/play-icon-white.png";

const Detail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [video, setVideo] = useState(null);

  const options = {
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMjNmOTU1YTlkMmY4ZjI0MTE2MTM5ZTdmZWI4Mzc3MyIsIm5iZiI6MTc1NjM1OTAyMy41MjYsInN1YiI6IjY4YWZlOTZmYmY1ZGI0ZjBkZWZhOTVlMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.gHcQ4hb2HiIZWOFE5Ld5tRDgSIxefY_K5c2Nx08Ukmc",
    },
  };

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        // 🎬 Movie details
        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}?language=en-US`,
          options
        );
        setMovie(response.data);

        // 🎥 Videos
        const videoRes = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
          options
        );

        const trailer = videoRes.data.results.find(
          (vid) => vid.type === "Trailer"
        );
        setVideo(trailer ? trailer.key : null);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (!movie) {
    return (
      <Content>
        <h2 style={{ color: "white" }}>Loading...</h2>
      </Content>
    );
  }

  return (
    <Content>
      <Container>
        {/* ❌ Close Button */}
        <Link to="/home" className="video-page-container">
          <Crosssymbol>
            <p>X</p>
          </Crosssymbol>
        </Link>

        {/* 🔥 Background */}
        <Background>
          <img
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt={movie.title}
          />
        </Background>

        {/* 🎬 Title */}
        <Imagetitle>
          <h1>{movie.title}</h1>
        </Imagetitle>

        {/* 🎮 Controls */}
        <Control>
          <PlayButton>
            <img src={Playbutton1} alt="Play" />
            <span>PLAY</span>
          </PlayButton>

          {video && (
            <TrailerButton
              onClick={() =>
                window.open(`https://www.youtube.com/watch?v=${video}`, "_blank")
              }
            >
              <img src={Playbutton2} alt="Trailer" />
              <span>TRAILER</span>
            </TrailerButton>
          )}

          <AddButton>
            <span>+</span>
          </AddButton>

          <GroupButton>
            <img src="/images/group-icon.png" alt="" />
          </GroupButton>
        </Control>

        {/* 📌 Subtitle */}
        <Subtitle>
          {movie.release_date?.split("-")[0]} <span>.</span>{" "}
          {movie.vote_average.toFixed(1)} Rating <span>.</span>{" "}
          {movie.runtime} min
        </Subtitle>

        {/* 📖 Overview */}
        <Paragraph>{movie.overview}</Paragraph>

        {/* 🎭 Genres */}
        <Description>
          <p>{movie.genres.map((g) => g.name).join(" | ")}</p>
        </Description>
      </Container>
    </Content>
  );
};

export default Detail;

/* ---------------- STYLED COMPONENTS ---------------- */

const Content = styled.div``;

const Container = styled.div`
  min-height: calc(100vh);
  padding: 0 calc(3.5vw + 5px);
  position: relative;
  display: flex;
  flex-direction: column;

  &:before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(to right, rgba(0, 0, 0, 0.84), transparent);
    z-index: 1; /* overlay */
  }
`;

const Background = styled.div`
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 0;
  opacity: 0.8;

  img {
    object-fit: cover;
    width: 100%;
    height: 100%;
  }
`;

const Imagetitle = styled.div`
  margin-top: 60px;
  min-height: 100px;
  z-index: 2;

  h1 {
    font-size: 3rem;
    font-weight: bold;
    color: white;
    font-family: "Poppins", sans-serif;

    @media (max-width: 768px) {
      font-size: 1.8rem;
    }

    @media (max-width: 480px) {
      font-size: 1.4rem;
    }

    @media (min-width: 1600px) {
      font-size: 4rem;
    }
  }
`;

const Control = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 20px;
  z-index: 2;

  @media (max-width: 768px) {
    gap: 12px;
  }
`;

const PlayButton = styled.button`
  background-color: white;
  display: flex;
  align-items: center;
  padding: 8px 20px;
  border: 2px solid transparent;
  border-radius: 4px;
  letter-spacing: 2px;
  cursor: pointer;
  font-size: 1rem;

  span {
    font-weight: bold;
  }

  &:hover {
    border: 2px solid black;
  }

  @media (max-width: 768px) {
    padding: 6px 14px;
    font-size: 0.8rem;
  }

  @media (min-width: 1600px) {
    padding: 12px 30px;
    font-size: 1.2rem;
  }
`;

const TrailerButton = styled(PlayButton)`
  background: rgba(0, 0, 0, 0.4);
  color: white;
  border: 1px solid rgb(249, 249, 249);
  text-transform: uppercase;

  &:hover {
    border: 2px solid white;
  }
`;

const AddButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  font-size: 2rem;
  background-color: rgba(0, 0, 0, 0.6);
  color: white;
  cursor: pointer;

  @media (max-width: 768px) {
    width: 36px;
    height: 36px;
    font-size: 1.5rem;
  }

  @media (min-width: 1600px) {
    width: 55px;
    height: 55px;
    font-size: 2.5rem;
  }
`;

const GroupButton = styled(AddButton)`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Subtitle = styled.div`
  margin-top: 40px;
  color: whitesmoke;
  display: inline-block;
  padding: 5px 10px;
  font-weight: 600;
  font-family: sans-serif;
  z-index: 2;
  font-size: 1rem;

  span {
    margin: 0 5px;
  }

  @media (max-width: 768px) {
    font-size: 0.85rem;
  }

  @media (max-width: 480px) {
    font-size: 0.75rem;
  }

  @media (min-width: 1600px) {
    font-size: 1.2rem;
  }
`;

const Paragraph = styled.div`
  margin-top: 10px;
  color: white;
  font-size: 16px;
  line-height: 1.6;
  max-width: 700px;
  z-index: 2;
  font-family: "Poppins", sans-serif;

  @media (max-width: 768px) {
    font-size: 14px;
    max-width: 90%;
  }

  @media (max-width: 480px) {
    font-size: 12px;
  }

  @media (min-width: 1600px) {
    font-size: 18px;
    max-width: 1000px;
  }
`;

const Description = styled.div`
  z-index: 2;
  margin: 30px 0;

  p {
    color: white;
    font-size: 15px;
    font-weight: 500;
    font-family: "Poppins", sans-serif;

    @media (max-width: 768px) {
      font-size: 13px;
    }

    @media (max-width: 480px) {
      font-size: 11px;
    }

    @media (min-width: 1600px) {
      font-size: 18px;
    }
  }
`;

const Crosssymbol = styled.div`
  p {
    color: white;
    z-index: 20;
    margin-left: 99%;
    margin-top: 25px;
    position: relative;
    font-family: "Poppins", sans-serif;
    font-weight: 400;
    font-size: 1.7rem;
    cursor: pointer;

    &:hover {
      transform: scale(1.5);
      transition: 250ms;
    }

    @media (max-width: 768px) {
      font-size: 1.3rem;
      margin-left: 95%;
    }

    @media (max-width: 480px) {
      font-size: 1rem;
      margin-left: 92%;
    }

    @media (min-width: 1600px) {
      font-size: 2.5rem;
    }
  }
`;
