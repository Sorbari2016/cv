import facebookIcon from "../assets/icons/facebook.png";
import linkedInIcon from "../assets/icons/linkedin.png";
import xIcon from "../assets/icons/twitter.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer id="main-footer">
      <div className="footer-container">
        <div className="social-links">
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <img src={facebookIcon} alt="facebook logo" />
          </a>
          <a
            href="https://x.com/clematins_?s=21"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (formerly Twitter)"
          >
            <img src={xIcon} alt="x logo" />
          </a>
          <a
            href="www.linkedin.com/in/clematins-nwiibee-77a179164"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <img src={linkedInIcon} alt="linkedIn logo" />
          </a>
        </div>
        <p className="copyright">
          Made with love by <strong>Blackpage Tech</strong>&copy;{" "}
          {currentYear}{" "}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
