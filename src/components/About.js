import User from "./User";
import UserClass from "./UserClass";

const About = () => {
  return (
    <div>
      <h1>About Page</h1>
      <User name={"Vamshi (function component)"} />
      <br />
      <hr />
      <UserClass name={"Vamshi (class component)"} />
    </div>
  );
};

export default About;
