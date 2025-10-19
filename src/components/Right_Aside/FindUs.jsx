import { FaSquareFacebook, FaSquareInstagram, FaSquareTwitter } from "react-icons/fa6";

const FindUs = () => {
  return (
    <div className="mt-8">
      <h2 className="mb-4 text-[20px] font-semibold">Find Us On</h2>
      <div className="join join-vertical w-full">
        <button className="btn join-item justify-start bg-base-100 text-accent rounded-t-[10px] hover:bg-base-200"><FaSquareFacebook size={20} /> Facebook</button>
        <button className="btn join-item justify-start bg-base-100 text-accent hover:bg-base-200"><FaSquareTwitter size={20} /> Twitter</button>
        <button className="btn join-item justify-start bg-base-100 text-accent rounded-b-[10px] hover:bg-base-200"><FaSquareInstagram size={20} /> Instagram</button>
      </div>
    </div>
  );
};

export default FindUs;
