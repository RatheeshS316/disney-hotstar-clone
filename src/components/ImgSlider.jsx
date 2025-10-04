

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styled from "styled-components";
import Imgslider1 from "/images/slider-badag.jpg";
import Imgslider2 from "/images/slider-badging.jpg";
import Imgslider3 from "/images/slider-scale.jpg";
import Imgslider4 from "/images/slider-scales.jpg";

const ImgSlider = () => {
  let settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <Carousel {...settings}>
      <Wrap>
        <img src={Imgslider1} alt="Slider 1" />
      </Wrap>
      <Wrap>
        <img src={Imgslider2} alt="Slider 2" />
      </Wrap>
      <Wrap>
        <img src={Imgslider3} alt="Slider 3" />
      </Wrap>
      <Wrap>
        <img src={Imgslider4} alt="Slider 4" />
      </Wrap>
    </Carousel>
  );
};

export default ImgSlider;

// ✅ Styled Components
const Carousel = styled(Slider)`
  margin-top: 10px;

  ul li button {
    &:before {
      margin-top:10px;
      font-size: 10px;
      color: rgba(255, 255, 255, 0.24);
    }
  }

  li.slick-active button:before {
    color: white;
  }

  .slick-list {
    overflow: visible;
  }

  button {
    z-index: 1;
  }
`;

const Wrap = styled.div`
  cursor: pointer;

  img {
    border: 4px solid transparent;
    border-radius: 6px;
    width: 100%;
    height: 500px;
    object-fit: cover;
    box-shadow: rgb(0 0 0 / 69%) 0px 26px 20px -10px,
      rgb(0 0 0 / 73%) 0px 16px 10px -10px;
    transition-duration: 300ms;

    &:hover {
      border: 3px solid rgba(249, 249, 249, 0.8);
    }

    /* ✅ Responsive Breakpoints */
    @media (max-width: 1200px) {
      height: 400px;
    }

    @media (max-width: 992px) {
      height: 350px;
    }

    @media (max-width: 768px) {
      height: 280px;
    }

    @media (max-width: 576px) {
      height: 200px;
    }

    @media (min-width: 1600px) {
      height: 650px; /* ✅ For large TVs */
    }
  }
`;
