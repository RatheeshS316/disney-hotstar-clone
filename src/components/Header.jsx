import React from "react";
import styled from "styled-components";
import { useSelector, useDispatch } from "react-redux";
import { selectUserName, selectUserPhoto } from "./userSlice";
import { handleAuth } from "./auth";
import Headerlogo from '/images/logo.svg';
import Homeicon from '/images/home-icon.svg';
import Searchicon from '/images/search-icon.svg';
import Watchlisticon from '/images/watchlist-icon.svg';
import Originalicon from '/images/original-icon.svg';
import Movieicon from '/images/movie-icon.svg';
import Seriesicon from '/images/series-icon.svg';
import Kidsimage from '/images/kid.svg';
import profileimg from '/images/logo.svg';

const Header = () => {
  const dispatch = useDispatch();
  const userName = useSelector(selectUserName);
  const userPhoto = useSelector(selectUserPhoto);

  return (
    <Nav>
      {/* Logo */}
      <Logo src={Headerlogo} alt="Hotstar Logo" />

      {/* If NOT logged in → show login button */}
      {!userName ? (
        <LoginContainer>
          <Login onClick={() => handleAuth(userName, dispatch)}>Login</Login>
        </LoginContainer>
      ) : (
        <>
          {/* Menu */}
          <Navmenu>
            <a>
              <img src={Homeicon} alt="Home" />
              <span>HOME</span>
            </a>
            <a>
              <img src={Searchicon} alt="Search" />
              <span>SEARCH</span>
            </a>
            <a>
              <img src={Watchlisticon} alt="Watchlist" />
              <span>WATCHLIST</span>
            </a>
            <a>
              <img src={Originalicon} alt="Originals" />
              <span>ORIGINALS</span>
            </a>
            <a>
              <img src={Movieicon} alt="Movies" />
              <span>MOVIES</span>
            </a>
            <a>
              <img src={Seriesicon} alt="Series" />
              <span>SERIES</span>
            </a>
            <a className="image">
              <img src={Kidsimage} alt="Kids" />
            </a>
          </Navmenu>

          {/* User Image */}
          <UserProfile>
          <UserImg
            onClick={() => handleAuth(userName, dispatch)}
            src={userPhoto || "${profileimg}"}
            alt={userName || "User"}
          />
          <span>{userName}</span>
        </UserProfile>

        </>
      )}
    </Nav>
  );
};

export default Header;

// ✅ Styled Components with Media Queries
const Nav = styled.nav`
  background-color: #070d1f;
  height: 70px;
  display: flex;
  align-items: center;
  padding: 0 15px;
  position: relative;
  z-index: 2;
  overflow-x: hidden;

  @media (max-width: 1024px) {
    height: 65px;
    padding: 0 12px;
  }

  @media (max-width: 768px) {
    height: 60px;
    padding: 0 10px;
  }

  @media (max-width: 480px) {
    height: 55px;
    padding: 0 8px;
  }
`;

const Logo = styled.img`
  width: 90px;
  cursor: pointer;
  padding-left: 5px;

  @media (max-width: 1024px) {
    width: 75px;
  }

  @media (max-width: 768px) {
    width: 65px;
  }

  @media (max-width: 480px) {
    width: 55px;
  }
`;

const Navmenu = styled.div`
  display: flex;
  align-items: center;
  flex: 1;
  margin-left: 15px;
  overflow-x: auto;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE 10+ */
  &::-webkit-scrollbar {
    display: none; /* Chrome/Safari */
  }

  a {
    display: flex;
    align-items: center;
    padding: 0 10px;
    cursor: pointer;
    text-decoration: none;
    color: white;
    white-space: nowrap;

    img {
      height: 22px;
      margin-right: 6px;

      @media (max-width: 1024px) {
        height: 20px;
      }

      @media (max-width: 768px) {
        height: 18px;
      }

      @media (max-width: 480px) {
        height: 16px;
        margin-right: 0; /* save space on small screens */
      }
    }

    span {
      font-size: 14px;
      letter-spacing: 1.5px;
      position: relative;

      @media (max-width: 1100px) {
        font-size: 13px;
      }

      @media (max-width: 912px) {
        display: none;
      }

      @media (max-width: 600px) {
        display: none; /* ✅ only icons for very small screens */
      }

      &:after {
        content: "";
        height: 2px;
        background-color: white;
        position: absolute;
        left: 0;
        right: 0;
        bottom: -6px;
        opacity: 0;
        transform: scaleX(0);
        transform-origin: left center;
        transition: transform 250ms ease, opacity 250ms ease;
      }
    }

    &:hover span:after {
      opacity: 1;
      transform: scaleX(1);
    }
  }

  /* ✅ Fix: Hide Kids icon on mobile */
  a.image img {
    @media (max-width: 480px) {
      display: none;
    }
  }
`;

const UserProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: #fff;
  font-size: 14px;
  white-space: nowrap; /* name cut aagama */
  margin-left: 20px;
`;

const UserImg = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  cursor: pointer;

  @media (max-width: 1024px) {
    width: 44px;
    height: 44px;
  }

  @media (max-width: 768px) {
    width: 38px;
    height: 38px;
  }

  @media (max-width: 480px) {
    width: 32px;
    height: 32px;
  }
`;

const Login = styled.div`
  border: 1px solid #f9f9f9;
  padding: 8px 16px;
  border-radius: 4px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  background-color: hsla(242, 86%, 9%, 0.60);
  transition: all 0.2s ease 0s;
  cursor: pointer;

  &:hover {
    background-color: #f9f9f9;
    color: #000;
    border-color: transparent;
  }

  @media (max-width: 768px) {
    padding: 6px 12px;
    font-size: 12px;
  }

  @media (max-width: 480px) {
    padding: 6px 10px;
    font-size: 11px;
  }
`;

const LoginContainer = styled.div`
  display: flex;
  flex: 1;
  justify-content: flex-end;
`;
