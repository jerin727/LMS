import blogData from "../../../constants/blogData"
import BlogCard from "./BlogCard"
import { Link } from "react-router-dom";
import { FaAnglesRight } from "react-icons/fa6";

const Blog = () =>{
return(
    <div className="w-full md:px-16 sm:px-10 px-4 space-y-8">
        <div className="w-full  flex items-center justify-between">
        <h2 className="text-2xl font-bold text-neutral-800">
          Latest blogs
        </h2>
        <div className="flex items-center gap-4">
          <Link
            to="/blogs"
            className="flex items-center gap-2
          text-sm font-semibld text-neutral-800 hover:text-sky-800 cursor-pointer ease-in-out duration-300"
          >
            View all <FaAnglesRight />
          </Link>
        </div>
      </div>
       <div className="w-full grid md:grid-cols-3 grid-cols-1 md:gap-x-10 md:gap-y-10 gap-x-5 gap-y-8">
          {blogData.map((blog, index)=>(
                    <BlogCard key={index} {...blog}/>
                ))}
      </div>
    </div>
)
}
export default Blog