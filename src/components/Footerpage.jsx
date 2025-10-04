import React from "react";
import styled from "styled-components";
import {Link} from "react-router-dom"
import Playstore from "/images/google-playstorelogo.webp";
import Appstore from "/images/ios-appstorelogo.webp"
function Footerpage() {
  return (
    <Container>
      <div className="bg-ground">
        {/* Column 1 */}
        <div className="flex-1">
          <h4>Company</h4>
          <p>About Us</p>
          <p>Careers</p>
          <p>&copy; 2025 STAR . All Rights Reserved.</p>
          <p>Terms of Use | Privacy Policy | FAQ</p>
        </div>

        {/* Column 2 */}
        <div className="flex-1">
          <h4>View Website In</h4>
          <select>
            <option>English</option>
            <option>Tamil</option>
            <option>Telugu</option>
            <option>Malayalam</option>
            <option>Urdu</option>
          </select>
        </div>

        {/* Column 3 */}
        <div className="flex-1 flex-4">
          <h4>Need Help?</h4>
          <p>
            This app gives you a smooth and simple experience. It is easy for
            anyone to use without confusion. All the features you need are built
            right inside.
          </p>
        </div>

        {/* Column 4 */}
        <div className="flex-1">
          <h4>Connect with Us</h4>
          <p>
            <i className="fab fa-facebook-f"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-twitter"></i>
          </p>
          <div className="app-links">
            <img src={Playstore} alt="Google Play" />
            <img src={Appstore} alt="App Store" />
          </div>
          <Link to={"/"}>
          <Button>Logout</Button>
          </Link>
        </div>
      </div>
    </Container>
  );
}

export default Footerpage;

// ✅ Styles
const Container = styled.div`
  font-family: Poppins, sans-serif;
  background-color: #11131c;
  padding: 20px;
  color: #f7f8fa;

  .bg-ground {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); /* auto responsive */
    gap: 20px;
    padding: 25px;
  }

  h4 {
    font-size: 18px;
    margin-bottom: 10px;
  }

  p {
    font-size: 14px;
    color: #f7f8fa8e;
    margin-bottom: 8px;
  }

  select {
    background: #11131c;
    color: #f7f8fa;
    border: 1px solid #2b2d3a;
    border-radius: 8px;
    padding: 0.5rem 1rem;
    font-size: 0.95rem;
    cursor: pointer;
  }

  select:hover {
    border-color: #4ea3ff;
  }

  i {
    padding: 6px;
    font-size: 18px;
    color: white;
    margin-right: 8px;
    cursor: pointer;
    transition: 0.3s;
  }

  i:hover {
    color: #00aeef;
  }

  .app-links {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  img {
    width: 120px;
    height: 38px;
    margin-top: 8px;
    cursor: pointer;
    transition: 0.3s;
  }

  img:hover {
    border: 2px solid #00aeef;
    border-radius: 5px;
    transform: scale(1.05);
  }
`;

const Button = styled.button`
  width: 120px;
  height: 40px;
  margin-top: 10px;
  background: #11131c;
  color: #f7f8fa;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  border: 1px solid white;
  transition: 0.3s;

  &:hover {
    border-color: #00aeef;
    box-shadow: 0 0 12px rgba(0, 174, 239, 0.6);
    transform: translateY(-2px);
  }

  &:active {
    transform: scale(0.95);
  }
`;
