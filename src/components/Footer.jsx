
import { Link } from "react-router-dom";
import {
    FaGraduationCap,
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaLinkedinIn,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
} from "react-icons/fa";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-about">
                    <h2>
                        <FaGraduationCap /> Pro Edu
                    </h2>
                    <p>
                        Pro Edu is an online learning platform where
                        students can learn new skills and build a better future.
                    </p>

                    <div className="social-links">
                        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                            <FaFacebookF />
                        </a>
                        <a href="https://www.twitter.com/" target="_blank" rel="noreferrer">
                            <FaTwitter />
                        </a>
                        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                            <FaInstagram />
                        </a>
                        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                            <FaLinkedinIn />
                        </a>
                    </div>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/courses">Courses</Link>
                    <Link to="/deals">Deals</Link>
                    <Link to="/success">Success</Link>
                    <Link to="/about">About</Link>
                </div>

                <div className="footer-contact">
                    <h3>Contact Us</h3>
                    <p><FaMapMarkerAlt /> Dhaka, Bangladesh</p>
                    <p><FaPhone /> +880 1837092142</p>
                    <p><FaEnvelope /> info@proedu.com</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>Copyright © 2026 Pro Edu. All Rights Reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;
