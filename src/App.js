import './App.css';

function App() {
  
  return (
    <div className="App">
      <nav className="App-header">
        <div className="Menu">
          <a href ="#intro" id="introtab" className="Menu-link active">Home</a>
          <a href="#about" id="abouttab" className="Menu-link">About</a>
          <a href ="#projects" id="projectstab" className="Menu-link">Projects</a>
        </div>
        <a href ="#contact" id="contacttab" className="Contact-link">
          <button className='btn'>Contact Me</button>
        </a>
      </nav>
      <div id="intro" className="Intro">
        <div className="Introduction">
          <span className="Intro-greeting">Hello,</span>
          <span className="Intro-text">
            I'm
            <span className="Intro-name"> Ashriya Kasanagottu</span>
            <br />
            Software Engineer | AI Enthusiast
          </span>
          <p className="Intro-description">
              I’m a versatile software engineer specializing in full-stack development and intelligent systems.
              <br />
              With React.js, FastAPI, Spring Boot, and ML/DL, I create high-performance, scalable solutions.
          </p>
          <a href="https://drive.google.com/file/d/1Gz0He5xNTQQTm-Qo1zwM1koOiVI2zXta/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="Intro-resume-button">
            <button className='btn'>Hire Me</button>
          </a>
        </div>
      </div>

      <div id="about" className="Skills">
        <span className="Skills-title">What I Do</span>
        <span className="Skills-desc">
          I specialize in creating dynamic and responsive web applications, as well as developing intelligent systems using machine learning and deep learning techniques.
        </span>
        <div className="skillBars" >
          <div className="skillBar">
            <div className="Skill-text">
              <h2>Full-Stack Web Development</h2>
              <p>HTML,CSS,React,Redux</p>
            </div>
          </div>
          <div className="skillBar">
            <div className="Skill-text">
              <h2>Backend Development</h2>
              <p>FastAPI,Spring Boot</p>
            </div>
          </div>
          <div className="skillBar">
            <div className="Skill-text">
              <h2>Machine Learning & Deep Learning</h2>
              <p>Python,TensorFlow,Keras,Pytorch,Scikit-learn</p>
            </div>
          </div>
        </div>
      </div>

      <div id="projects"   className="Projects">
        <span className="Projects-title">Projects</span>
        <div className="Project-Bars">
          <div className="Project-Bar">
            <div className="Project-info">
              <h2>My Aviator</h2>
              <p>Developed an application integrated with AI for enhanced user experience and reduce Manual processing of files.It do Summarize,Translate,Transcribe,Detect,Redact,Podcast</p>
            </div>
          </div>
          <div className="Project-Bar">
            <div className="Project-info">
              <h2>Smart Parking Management System in Malls </h2>
              <p>Developed a Ml Model using OpenCV which analyzes the parking slots & find the Vacant parking lots easily</p>
              </div>
          </div>
          <div className="Project-Bar">
            <div className="Project-info">
              <h2>Maternal Health Risk Prediction</h2>
              <p>Developed a predictive model with Ensemble Learning to assess maternal health risks and provide early warnings to healthcare providers, improving outcomes for mothers and infants in need.</p>
            </div>
          </div>
        </div>
      </div>
      
      <div id="contact" className="contactPage">
        <div className="Contact">
          <h1 className="contactPageTitle">Contact Me</h1>
          <span className="ContactDesc">Please Fill out the Form to connect with me</span>
          <form className="ContactForm">
            <input type="text" placeholder="Your Name" className="ContactInput" />
            <input type="email" placeholder="Your Email" className="ContactInput" />
            <textarea rows="5" placeholder="Message" className="ContactInput" />
            <button className="btn">Submit</button>
          </form>
        </div>
      </div>
      
      <footer className="Footer">
        © 2024 Ashriya Kasanagottu. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
