import PageTopBanner from "../../components/pageTop/pageTopBanner";
import VideoPlayer from "../../components/player/VideoPlayer";
import Description from "./description";
import DemoVideo from "../../assets/video.mp4";
const EnrollPrograms = () => {
  return (
    <div className="w-full min-h-screen flex-col space-y-16 pb-16">
      <PageTopBanner pageTitle={"Enroll Programs"} />
      <div className="w-full space-y-16 md:px-16 sm:px-10 px-4">
        <div className="w-full grid md:grid-cols-5 grid-cols-1 md:gap-12 gap-10 grid-flow-row-dense items-start">
          <div className="w-full md:col-span-3 cols-span-5 space-y-12">
            <VideoPlayer src={DemoVideo}/>
          </div>
          <div className="w-full md:col-span-2 col-span-5 space-y-8 sticky top-28">
            <Description />
          </div>
        </div>
      </div>
    </div>
  );
};
export default EnrollPrograms;
