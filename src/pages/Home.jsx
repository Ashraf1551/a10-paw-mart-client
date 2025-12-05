import CategorySection from "../component/CategorySection";
import PetCare from "../component/PetCare";
import PetHeroes from "../component/PetHeroes";
import PopularSection from "../component/PopularSection";
import Slider from "../component/Slider";
import WhyAdopt from "../component/WhyAdopt";

const Home = () => {
  return (
    <div>
      <title>Home | PawMart - Pet Adoption & Supply Portal</title>
      <Slider />
      <CategorySection />
      <PopularSection />
      <WhyAdopt />
      <PetHeroes />
      <PetCare />
    </div>
  );
};

export default Home;
