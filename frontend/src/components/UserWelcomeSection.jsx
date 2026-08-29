import "../Css/UserWelcome.css";


function UserWelcomeSection({user}) {
  return (
    <section id="welcomeSection">
      <h1 className="welcomeHeading"> Welcome Back,&nbsp;{user?.name}</h1>

      <h4 className="wSubHeading">Together, we can make our city better.</h4>

      <p className="welcomepara">
      Here's an overview of your reported issue.
      </p>
    </section>
  );
}
export default UserWelcomeSection;
