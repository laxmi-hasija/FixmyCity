import UserNav from "../components/UserNav";
import UserWelcomeSection from "../components/UserWelcomeSection";
import UserStats from "../components/UserStats";
import UserReportIssue from "../components/UserReportIssue";
import UserFooter from "../components/UserFooter";
import UserIssues from "../components/UserIssues";
function UserDashboard(){
  return(
 <section className="userDashboard">
  <UserNav/>
  <UserWelcomeSection/>
  <UserStats/>
  <UserIssues/>
  <UserReportIssue/>

 <UserFooter/>
 </section>)
}
export default UserDashboard;