import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My learning <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech Computer Science</h4>
                <h5>BML Munjal University</h5>
              </div>
              <h3>2023-NOW</h3>
            </div>
            <p>
              Studying at the School of Engineering and Technology in Gurugram,
              Haryana. Current cumulative GPA: 7.87/10.0.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Project Builder</h4>
                <h5>Java, Android, Web, AI</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Built SmartQuiz, BudgetBuddy, and an AI-based club event
              scheduler: projects focused on CRUD workflows, secure
              authentication, database integration, conflict detection, and
              smooth interfaces.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Oracle Certification</h4>
                <h5>OCI AI Foundations Associate</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Earned Oracle Cloud Infrastructure AI Foundations Associate through
              Oracle's Race to Certification program.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Creative Focus</h4>
                <h5>Code, games, apps, and websites</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Created a movie trailer and recommendation website with HTML, CSS,
              and JavaScript, combining preference analysis with a simple
              discovery experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
