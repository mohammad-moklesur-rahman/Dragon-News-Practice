import HeadMarquee from "../components/Header/HeadMarquee";
import Navbar from "../components/Header/Navbar";
import TopHead from "../components/Header/TopHead";
import MyContainer from "../components/MyContainer";

const HomeLayout = () => {
  return (
    <div>
      <header>
        <TopHead />
        <MyContainer>
          <HeadMarquee />
          <Navbar />
        </MyContainer>
      </header>
    </div>
  );
};

export default HomeLayout;
