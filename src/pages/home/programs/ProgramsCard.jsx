import { IoMdHeartDislike } from "react-icons/io";
import { PiBookOpenTextFill } from "react-icons/pi";
import { FaTag , FaStar, FaUserTie , FaAnglesRight} from "react-icons/fa6";
import { IoMdHeartEmpty } from "react-icons/io";
import { Link } from "react-router-dom";
import { FiClock } from "react-icons/fi";

const ProgramsCard = ({
  image,
  category,
  rating,
  title,
  lessons,
  students,
  duration,
  price,
}) => {
  return (
    <div className="'w-full rounded-xl border border-neutral-200 space-y-2 overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full aspect-16/10 object-cover object-center"
      />
      <div className="md:p-4 p-3 space-y-5">
        <div className="w-full flex items-center justify-between">
          <p
            className="w-fit text-sm text-sky-800 bg-sky-800/10 rounded-full px-3
            py-1 flex items-center gap-x-1.5"
          >
            <FaTag size={15} className="text-sky-700" />
            {category}
          </p>
          <div className="flex items-Center gap-x-3">
            <p
              className="text-sm text-yellow-500 border border-yellow-200 rounded-full px-3 py-1
               flex items-center gap-x-1"
            >
              <FaStar />
              {rating}
            </p>
            <button className="w-8 h-8 flex items-center nustify-center cursor-pointer">
              <IoMdHeartEmpty size={24} />
            </button>
          </div>
        </div>
        <Link
          to={"/programs/detail"}
          className="text-xl font-semibold text-neutral-950 line-clamp-2 text-ellipsis"
        >
          {title}
        </Link>
        <div className="w-full flex items-center jsutify-between flex-wrap gap-2">
          <div className="flex items-center gap-x-3">
            
            
            <p className="text-sm text-neutral-800 font-medium flex items-center gap-x-1.5">
              <PiBookOpenTextFill size={16} className="text-neutral-500" />
              {lessons}
            </p>
            <div className="w-1 h-1 rounded-full bg-neutral-400"></div>
            <p className="text-sm text-neutral-800 font-mrdium flex items-center gap-x-1.5">
              <FaUserTie size={16} className="text-neutral-500" />
              {students}
            </p>
            <div className="flex items-center gap-x-3">

            </div>
            <p className="text-sm text-neutral-800 font-medium flex items-center gap-x-1.5">
                <FiClock size={16} className="text-natural-500"/>
                {duration}
            </p>
          </div>
        </div>
        <div className="w-full h-px bg-neutral - 200"></div>
        <div className="w-full flex items-center justify-between">
            <p className="text-x1 font-bold text-neutral-900 flex items-center gap-x-1.5">
                {price}
            </p>
            <Link to={"/programs/enroll-programs-title"}
             className="w-fit text-sky-900 text-sm font-medium flex items-center justify-center gap-2 hover:text-sky-800
             transition-all ease-in-out duration-300">
                Enroll Now <FaAnglesRight />
             </Link>
        </div>
      </div>
    </div>
  );
};

export default ProgramsCard;
