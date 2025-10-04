import styled from "styled-components";
import Disney from "/images/viewers-disney.png";
import Disneyvideo from "/videos/disney.mp4";
import Pixar from "/images/viewers-pixar.png";
import Pixarvideo from "/videos/pixar.mp4";
import Marvel from "/images/viewers-marvel.png";
import Marvelvideo from "/videos/marvel.mp4";
import Starwars from "/images/viewers-starwars.png";
import Starwarsvideo from "/videos/star-wars.mp4";
import National from "/images/viewers-national.png";
import Nationalvideo from "/videos/national.mp4";


const Viewers = () => {
  return (
    <Container>
      <Wrap>
        <img src={Disney} alt="Disney" />
        <video autoPlay loop playsInline muted>
          <source src={Disneyvideo} type="video/mp4" />
        </video>
      </Wrap>
      <Wrap>
        <img src={Pixar} alt="Pixar" />
        <video autoPlay loop playsInline muted>
          <source src={Pixarvideo} type="video/mp4" />
        </video>
      </Wrap>
      <Wrap>
        <img src={Marvel} alt="Marvel" />
        <video autoPlay loop playsInline muted>
          <source src={Marvelvideo} type="video/mp4" />
        </video>
      </Wrap>
      <Wrap>
        <img src={Starwars} alt="Star Wars" />
        <video autoPlay loop playsInline muted>
          <source src={Starwarsvideo} type="video/mp4" />
        </video>
      </Wrap>
      <Wrap>
        <img src={National} alt="National Geographic" />
        <video autoPlay loop playsInline muted>
          <source src={Nationalvideo} type="video/mp4" />
        </video>
      </Wrap>
    </Container>
  );
};

export default Viewers;

const Container = styled.div`
  margin-top: 30px;
  padding: 30px 0 26px;
  display: grid;
  grid-gap: 25px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  /* ✅ Large TV screens */
  @media (min-width: 1600px) {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    grid-gap: 35px;
  }

  /* ✅ Tablets */
  @media (max-width: 1024px) {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  /* ✅ Phones */
  @media (max-width: 768px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-gap: 20px;
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-gap: 15px;
  }
`;

const Wrap = styled.div`
  padding-top: 56.25%; /* 16:9 aspect ratio */
  border-radius: 12px;
  box-shadow: rgb(0 0 0 / 69%) 0px 26px 30px -10px,
    rgb(0 0 0 / 73%) 0px 16px 10px -10px;
  cursor: pointer;
  overflow: hidden;
  position: relative;
  transition: all 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94) 0s;
  border: 3px solid rgba(249, 249, 249, 0.1);

  img {
    inset: 0;
    display: block;
    height: 100%;
    width: 100%;
    object-fit: contain;
    opacity: 1;
    position: absolute;
    transition: opacity 500ms ease-in-out;
    z-index: 2;
    top: 0;
  }

  video {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    opacity: 0;
    z-index: 1;
    object-fit: cover;
  }

  &:hover {
    box-shadow: rgb(0 0 0 / 80%) 0px 40px 58px -16px,
      rgb(0 0 0 / 72%) 0px 30px 22px -10px;
    transform: scale(1.05);
    border-color: rgba(249, 249, 249, 0.8);

    video {
      opacity: 1;   // main
    }
  }

  /* ✅ Responsiveness for smaller screens */
  @media (max-width: 768px) {
    border-radius: 8px;
  }

  @media (max-width: 480px) {
    border-radius: 6px;
  }

  @media (min-width: 1600px) {
    border-radius: 14px;
  }
`;
