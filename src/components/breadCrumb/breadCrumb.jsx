import React from "react";
import { Link, useLocation } from "react-router-dom";

const BreadCrumb = () => {
  const location = useLocation();
  const pathname = location.pathname.split("/").filter((x) => x);
  const breadCrumbPaths = [
    { name: "Home", link: "/" },
    ...pathname.map((segment, index) => ({
      name: segment.charAt(0).toUpperCase() + segment.slice(1),
      link: `/${pathname.slice(0, index + 1).join("/")}`,
    })),
  ];
  return (
    <div className="w-fit flex items-center gap-x-2">
      {breadCrumbPaths.map((path, index) => {
        const isLast = index === breadCrumbPaths.length - 1;
        return (
          <React.Fragment key={index}>
            {isLast ? (
              <p className="md:text-base text-sm font-normal text-zinc-400">
                {path.name}
              </p>
            ) : (
              <>
                <Link
                  to={path.link}
                  className="md:text-base text-sm font-normal text-zinc-300 hover:text-zinc-100"
                >
                  {path.name}
                </Link>
                <span className="md:text-base text-sm font-normal text-zinc-400">/</span>
              </>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
export default BreadCrumb;
