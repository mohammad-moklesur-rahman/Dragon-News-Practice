import Marquee from "react-fast-marquee";

const HeadMarquee = () => {
  return (
    <div className="bg-base-200 mt-7">
      <div className="flex gap-2 py-4 px-2 cursor-pointer">
        <button className="btn btn-secondary">Latest</button>
        <Marquee speed={60} pauseOnHover>
          <div className="flex gap-6 font-semibold">
            <p className="flex items-center gap-1">
              <span className="text-2xl text-green-500">(1)</span> Clashes break
              out near Bangladesh parliament as major parties sign a roadmap for
              change.
            </p>
            <p className="flex items-center gap-1">
              <span className="text-2xl text-green-500">(2)</span> Bangladesh
              parties sign reform charter, but student and leftist group stays
              away.
            </p>
            <p className="flex items-center gap-1">
              <span className="text-2xl text-green-500">(3)</span> ICC Women’s
              World Cup: Alyssa Healy’s century powers Australia’s 10-wicket
              demolition of Bangladesh.
            </p>
          </div>
        </Marquee>
      </div>
    </div>
  );
};

export default HeadMarquee;
