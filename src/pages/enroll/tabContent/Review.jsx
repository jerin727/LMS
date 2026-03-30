import testimonials from "../../../constants/testimonialData";
import ReviewsCard from "../../../components/tabs/reviews/ReviewsCard";
const Review = () => {
  return (
    <div className="w-full space-y-6">
      <div className="w-full flex items-center justify-between gap-4 border-b border-neutral-300 md:flex-nowwrap flex-wrap">
        <h1 className="text-xl font-semibold text-neutral-800">
          want to share your experiense with us?
        </h1>
        <button
          className="md:w-fit w-full bg-gradient-to-tr from-indigo-500
        via-sky-700 via-20% to-purple-700 text-neutral-50 cursor-pointer py-3
                px-8 rounded-full font-semibold ease-in-out duration-300"
        >
          Sign in to share
        </button>
      </div>
      <div className="space-y-1.5">
        <h3 className="text-xl font-semibold text-neutral-700">
          What our students say
        </h3>
        <p className="text-base text-neutral-600 font-normal">
          Here are some reviews from our students
        </p>
      </div>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {testimonials.map((review, index) => (
          <div key={index} className="break-inside-avoid w-full">
            <ReviewsCard testimonials={review} />
          </div>
        ))}
      </div>
    </div>
  );
};
export default Review;
