import { Link } from "react-router-dom";
import Home from "../pages/Home";
import { arrow } from "../assets/icons";

// Make a component which has reuseable content for displaying all three page's info + a intro info
const InfoBox = ({ text, link, btnText }) => (
  <div className="info-box">
    <p className=" font-medium sm:text-xl text-center">{text}</p>
    <Link to={link} className="neo-brutalism-white neo-btn min-w-max">
      {btnText}
      <img src={arrow} />
    </Link>
  </div>
);

// This component will render only one content object = renderContent obj
const renderContent = {
  1: (
    <h1 className="sm: text-xl sm: leading-snug text-center neo-brutalism-blue py-4 px-8 text-white mx-5">
      Welcome to <span className="font-bold"> Phalaano Phalaano. </span>
      <br /> A Web App Development Lab.
    </h1>
  ),
  2: (
    <InfoBox
      text="Phalaano Phalaano makes beautiful Websites."
      link="/about"
      btnText="Learn More..."
    />
  ),
  3: (
    <InfoBox
      text="Want to see some of my work."
      link="/projects"
      btnText="Visit My Portfolio!"
    />
  ),
  4: (
    <InfoBox
      text="Need a project done or looking for a dev? I'm just a few key-strokes away."
      link="/contact"
      btnText="Let's Talk!"
    />
  ),
};

const HomeInfo = ({ currentStage }) => {
  return renderContent[currentStage] || null;
};

export default HomeInfo;
