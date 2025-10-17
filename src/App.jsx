import './App.css';
import profileImg from '/images/profile.jpg';

function App() {
  return (
    <div className="AppLayout">
      <LeftPanel />
      <RightPanel />
    </div>
  );
}

function LeftPanel() {
  return (
    <div className="leftPanel">
      <ProfileInfo img={profileImg} name1="Liandrei" name2="Lumba" />
      <SectionTitle label="Contact" />
      <ContactDetails 
        address="Mexico, Pampanga"
        phone="+639954563026"
        email="ld_lumba.student@ua.edu.ph"
      />
      <SectionTitle label="Skills" />
      <SkillsList 
        skills={[
          "Able to create basic websites using HTML, CSS, and JavaScript",
          "Familiar with backend development using Python and Django",
          "Knowledgeable in basic computer networking using Cisco Packet Tracer",
          "Proficient in Web Design through CSS and Wordpress",
          "Certification in Information Technology Specialist in Databases"
        ]}
      />
    </div>
  );
}

function ProfileInfo(props) {
  return (
    <div className="profileInfo">
      <img src={props.img} alt="Profile" />
      <FullName name={props.name1} />
      <FullName name={props.name2} />
    </div>
  );
}

function FullName(props) {
  return <div className="fullName">{props.name}</div>;
}

function SectionTitle(props) {
  return <div className="sectionTitle">{props.label}</div>;
}

function ContactDetails(props) {
  return (
    <div className="contactDetails">
      <b><strong>Address</strong></b>
      <p>{props.address}</p>
      <b><strong>Phone</strong></b>
      <p>{props.phone}</p>
      <b><strong>Email</strong></b>
      <p>{props.email}</p>
    </div>
  );
}

function SkillsList(props) {
  return (
    <div className="skillsList">
      <ul>
        {props.skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

function RightPanel() {
  return (
    <div className="rightPanel">
      <Intro text="I am a BS in Information Technology student with hands-on
       experience in web development, backend programming, and basic networking. I am especially
       confident in my Web Design skills, learned through HTML+CSS application and Wordpress. 
       I am eager to apply my knowledge in real-world settings to grow as a future IT professional." />
      <SectionHeader title="Education" />
      <EducationBlock />
      <SectionHeader title="Experience" />
      <ExperienceBlock />
    </div>
  );
}

function Intro(props) {
  return (
    <div className="introText">
      <p>{props.text}</p>
    </div>
  );
}

function SectionHeader(props) {
  return <div className="sectionHeader">{props.title}</div>;
}

function EducationBlock() {
  return (
    <div className="educationBlock">
      <div className="educationDate" />
      <div className="educationDetails">
        <b>Bachelor of Science in Information Technology</b>
        <p>University of the Assumption – 2023 to Present</p>
        <b>Senior High School (GAS Strand)</b>
        <p>University of the Assumption – 2021 to 2023</p>
      </div>
    </div>
  );
}

function ExperienceBlock() {
  return (
    <div className="experienceBlock">
      <ExperienceEntry
        year="2023 - Present"
        title="Coding & Tech Skills"
        place="University of the Assumption"
        tasks={[
          "Python, C++ Programming",
          "MySQL Database",
          "HTML, CSS, Javascript Web Development",
        ]}
      />
      <ExperienceEntry
        year="2023 - 2025"
        title="IT Seminar Attendances"
        place="University of the Assumption"
        tasks={[
          "Innovate and Influence: Your Personal Brand's Role in IT Excellence",
          "TechKada 2025: Rise of the UAce",
        ]}
      />
    </div>
  );
}

function ExperienceEntry({ year, title, place, tasks }) {
  return (
    <div className="experienceEntry">
      <div className="experienceDate">{year}</div>
      <div className="experienceDetails">
        <b>{title}</b>
        <p>{place}</p>
        <ul>
          <li>{tasks[0]}</li>
          <li>{tasks[1]}</li>
          <li>{tasks[2]}</li>
        </ul>
      </div>
    </div>
  );
}

export default App;
