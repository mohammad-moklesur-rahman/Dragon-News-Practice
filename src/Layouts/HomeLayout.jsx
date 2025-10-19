import { Suspense } from "react";
import HeadMarquee from "../components/Header/HeadMarquee";
import Navbar from "../components/Header/Navbar";
import TopHead from "../components/Header/TopHead";
import Category from "../components/Left_Aside/Category";
import MyContainer from "../components/MyContainer";
import { Outlet } from "react-router";
import LoginOthers from "../components/Right_Aside/LoginOthers";
import FindUs from "../components/Right_Aside/FindUs";
import Qzone from "../components/Right_Aside/Qzone";
import AdsArea from "../components/Right_Aside/AdsArea";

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
      <MyContainer>
        <section className="grid grid-cols-12 gap-8">
          <aside className="left-aside col-span-3">
            <h2 className="text-[20px] text-[#403F3F] font-semibold">
              All Category
            </h2>
            <Suspense fallback={<h2>Loading...</h2>}>
              <Category />
            </Suspense>
          </aside>
          <main className="col-span-6">
            <Outlet />
          </main>
          <aside className="right-aside col-span-3">
            <div className="sticky top-0">
              <LoginOthers />
              <FindUs />
              <Qzone />
              <AdsArea />
            </div>
          </aside>
        </section>
      </MyContainer>
    </div>
  );
};

export default HomeLayout;
