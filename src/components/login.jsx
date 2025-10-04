import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectUserName } from './userSlice';
import { handleAuth } from './auth';
import Ctalogo1 from '/images/cta-logo-one.svg';
import Ctalogo2 from '/images/cta-logo-two.png';
import loginbg from '/images/login-background.jpg';


const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userName = useSelector(selectUserName);

  useEffect(() => {
    if (userName) {
      navigate('/home');
    }
  }, [userName, navigate]);

  return (
    <Container>
      <CTA>
        <CTALogo1 src={Ctalogo1} alt="CTA Logo 1" />
        <SignUp onClick={() => handleAuth(userName, dispatch)}>GET ALL THERE</SignUp>
        <Description>
          Get Premium Access to Raya and the last Dragon for an Additional fee with a Disney+ Subscription. As of 26/08/25, the price and the Disney+ and the Disney Bundle Will Increased by $1.
        </Description>
        <CTALogo2 src={Ctalogo2} />
      </CTA>
    </Container>
  );
};

export default Login;

const Container = styled.div`
  position: relative;
  height: calc(100vh - 70px);
  display: flex;
  justify-content: center;
  align-items: flex-start;

  &:before {
    position: absolute;
    content: "";
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background-position: top;
    background-image: url(${loginbg});
    background-size: cover;
    background-repeat: no-repeat;
    z-index: -1;
  }

  @media (max-width: 600px) {
    align-items: flex-start;
    padding: 0 10px;
    min-height: 100vh;
  }

  @media (min-width: 1600px) {
    align-items: center;
  }
`;

const CTA = styled.div`
  max-width: 650px;
  padding: 80px 40px;
  width: 70%;
  display: flex;
  flex-direction: column;
  margin-top: 100px;
  background: rgba(0,0,0,0.6);
  border-radius: 18px;

  @media (max-width: 1000px) {
    margin-top: 60px;
    padding: 50px 20px;
    max-width: 500px;
    width: 90%;
  }

  @media (max-width: 600px) {
    margin-top: 30px;
    padding: 32px 8px;
     margin-top: 100px ;
    max-width: 99vw;
    border-radius: 10px;
  }

  @media (min-width: 1600px) {
    max-width: 900px;
    padding: 100px 60px;
    margin-top: 0;
  }
`;

const CTALogo1 = styled.img`
  width: 100%;
  margin-bottom: 18px;

  @media (max-width: 600px) {
    margin-bottom: 8px;
  }

  @media (min-width: 1600px) {
    margin-bottom: 30px;
    max-width: 65%;
    align-self: center;
  }
`;

const SignUp = styled.a`
  width: 100%;
  background-color: #0063e5;
  font-weight: bold;
  padding: 17px 0;
  color: #f9f9f9;
  border-radius: 4px;
  text-align: center;
  font-size: 18px;
  cursor: pointer;
  transition: all 250ms;
  letter-spacing: 1.5px;
  margin-top: 8px;

  &:hover {
    background-color: #0483ee;
  }

  @media (max-width: 600px) {
    padding: 14px 0;
    font-size: 16px;
  }

  @media (min-width: 1600px) {
    padding: 25px 0;
    font-size: 24px;
  }
`;

const Description = styled.p`
  font-size: 11px;
  letter-spacing: 1.5px;
  text-align: center;
  line-height: 1.5;
  padding: 10px;

  @media (max-width: 600px) {
    font-size: 10px;
    padding: 6px;
  }

  @media (min-width: 1600px) {
    font-size: 16px;
    padding: 18px;
  }
`;

const CTALogo2 = styled.img`
  width: 90%;
  align-self: center;

  @media (max-width: 600px) {
    width: 97%;
    margin-top: 12px;
  }
  @media (min-width: 1600px) {
    width: 70%;
    margin-top: 24px;
  }
`;
