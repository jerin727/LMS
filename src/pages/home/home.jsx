import Hero from "./hero/Hero";
import { useEffect } from "react";
import Stats from "../../constants/stats";
import Category from "./category/Category";
import Programs from "./programs/Programs";
import QuickAccess from "./quickaccess/QuickAccess";
import Blog from "./blog/Blog";

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="space-y-1 w-full min-h-screen flex flex-col pb-16">
      <Hero />
      <div className="!-mt-16">
        <Stats />
      </div>
      <Category />
      <Programs />
      <QuickAccess />
      <Blog />
    </div>
  );
};
export default Home;
