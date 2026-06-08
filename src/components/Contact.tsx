import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="mailto:dushyant.23cse@bmu.edu.in"
                data-cursor="disable"
              >
                dushyant.23cse@bmu.edu.in
              </a>
            </p>
            <p>
              <a href="tel:8058930876" data-cursor="disable">
                8058930876
              </a>
            </p>
            <h4>Education</h4>
            <p>
              B.Tech Computer Science, BML Munjal University, Gurugram -
              2023-Present
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/Dushyant-code2003"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="mailto:dushyant.23cse@bmu.edu.in"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
            <a
              href="tel:8058930876"
              data-cursor="disable"
              className="contact-social"
            >
              Call <MdArrowOutward />
            </a>
            <a
              href="/DushyantPatidar_BMU_Resume_New.pdf"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Resume <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Dushyant Patidar</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
