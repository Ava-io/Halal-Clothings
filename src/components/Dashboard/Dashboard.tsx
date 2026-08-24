import HeroComponent from "../Hero/HeroComponent";
import NavComponent from "../NavBar/NavComponent";
import SectionOneComponent from "../SectioOne/SectionOneComponent";


const Dashboard = () => {
  return (
    <div className="bg-[#EBE9E2]">
      <div>
        <NavComponent />
      </div>
      <div>
        <HeroComponent />
      </div>
      <div>
        <SectionOneComponent />
      </div>
    </div>
  );
};

export default Dashboard;
