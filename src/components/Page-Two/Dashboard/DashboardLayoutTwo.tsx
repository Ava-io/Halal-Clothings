import NavComponent from "../../NavBar/NavComponent";
import SectionOneLayoutTwo from "../SectionOneLayoutTwo/SectionOneLayoutTwo";
import SectionTwoLayoutTwo from "../SectionTwoLayoutTwo/SectionTwoLayoutTwo";

const DashboardLayoutTwo = () => {
  return (
    <div>
      <div>
        <NavComponent />
      </div>
      <div>
        <SectionOneLayoutTwo />
      </div>
      <div>
        <SectionTwoLayoutTwo />
      </div>
    </div>
  );
};

export default DashboardLayoutTwo;
