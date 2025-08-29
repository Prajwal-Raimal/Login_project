import "../Welcome/Welcome.css";
import { useNavigate } from "react-router-dom";
import Welcomeimg from "../Assest/Welcomeimg.svg";

function Welcome() {
  const navigate = useNavigate();

  function handlelog() {
    navigate("/");
  }

  return (
    <div className="welcome-main">
      <div className="welcome-div">
        <div className="card-left">
          <h1>Welcome</h1>
          <p>thank you for exploring our project.</p>
          <p>We're excited to share our vision with you.</p>
          <p>Let's build something meaningful together.</p>
        </div>

      
        <div className="card-right">
          <img src={Welcomeimg} alt="" />

          <button onClick={handlelog}>Logout</button>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
