import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const LoginOthers = () => {
  return (
    <div className="join join-vertical w-full">
      <button className="btn join-item border-0 bg-base-100 justify-start shadow-none mb-2 text-[20px] font-semibold p-0">
        Login With
      </button>
      <button className="btn join-item my-2 bg-base-100 rounded-2xl hover:bg-base-200 flex items-center text-[16px] text-green-700">
        <FcGoogle size={25} /> Login with Google
      </button>
      <button className="btn join-item bg-base-100 rounded-2xl hover:bg-base-200 flex items-center text-[16px] text-primary">
        <FaGithub size={25} /> Login with Github
      </button>
    </div>
  );
};

export default LoginOthers;
