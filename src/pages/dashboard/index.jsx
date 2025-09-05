import Profile from "../../components/user-profile";
import { withAuth } from "../../hoc/withAuth";

function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
    </>
  );
}

export default withAuth(Dashboard);
