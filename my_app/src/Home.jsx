import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate(); // navigation function

  // Button click handler
  const goToContact = () => {
    navigate("/contact");  // contact page par bhej dega
  };

  const gotoprofile = () => {
    navigate("/profile");
  };

  return (
    <div>
      <h1>This is Home Page</h1>
      <p>Welcome to the homepage!</p>

      {/* Button to navigate */}
      <button onClick={goToContact}>
        Go to Contact Page
      </button>

      <button onClick={gotoprofile}>Go to Profile Page</button>
    </div>
  );
}

export default Home;