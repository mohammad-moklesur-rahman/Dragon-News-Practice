import { format } from "date-fns";
import logoImg from "../../assets/logo.png";

const TopHead = () => {
  const today = new Date()
  const dayName = format(today, "EEEE")
  const othersDate = format(today, "LLLL d, yyyy")
  return (
    <div className="text-center mt-5">
      <figure className="flex justify-center">
        <img className="w-sm" src={logoImg} alt="" />
      </figure>
      <p className="text-accent text-[18px] my-1">Journalism Without Fear or Favour</p>
      <p className="text-[20px] font-medium"><span>{dayName},</span> <span className="text-accent">{othersDate}</span></p>
    </div>
  );
};

export default TopHead;
