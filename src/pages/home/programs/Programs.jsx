import { FaAnglesRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import programsData from "../../../constants/programsData";
import ProgramsCard from "./ProgramsCard";
const Programs = () => {
  return (
    <div className="w-full md:px-15 sm:px-10 px-4 space-y-8">
      <div className="w-full  flex items-center justify-between">
        <h2 className="text-2xl font-bold text-neutral-800">
          Featured programs
        </h2>
        <div className="flex items-center gap-4">
          <Link
            to="/category"
            className="flex items-center gap-2
          text-sm font-semibld text-neutral-800 hover:text-sky-800 cursor-pointer ease-in-out duration-300"
          >
            View all <FaAnglesRight />
          </Link>
        </div>
      </div>
      <div className="w-full grid md:grid-cols-4 grid-cols-1 md:gap-10 gap-5">
          {programsData.map((programs, index)=>(
                    <ProgramsCard key={index} {...programs}/>
                ))}
      </div>
    </div>
  );
};

export default Programs;
