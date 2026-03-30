import PageTopBanner from "../../components/pageTop/pageTopBanner";

const Programs = () => {
  return (
    <div className="w-full min-h-screen flex-col space-y-16 pb-16">
      <PageTopBanner pageTitle={"Programs"} />
      <div className="space-y-8 w-full md:px-16 sm:px-10 px-4">
        <div className="w-full flex items-center gap-6">
          <input
            type="text"
            placeholder="Search"
            className="max-w-sm w-full rounded-lg px-3 h-12 bg-transparent focus:bg-sky-500/5 borderborder-neutral-300 focus:border-sky-500 outline-none ease-in-out duration-300"
          />
          <select className="max-w-sm w-full rounded-lg px-3 h-12 bg-transparent focus:bg-sky-500/5 borderborder-neutral-300 focus:border-sky-500 outline-none ease-in-out duration-300">
          
          <option value="all">All</option>
          <option value="web">Web</option>
          <option value="data">Data</option>
          </select>
        </div>
         <div className="w-full grid md:grid-cols-3 grid-cols-1 md:gap-x-10 md:gap-y-10 gap-x-5 gap-y-8">
          {programsData.map((programs, index)=>(
                    <ProgramsCard key={index} {...programs}/>
                ))}
      </div>
      </div>
    </div>
  );
};
