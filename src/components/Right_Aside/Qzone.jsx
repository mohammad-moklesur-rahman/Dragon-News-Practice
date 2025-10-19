import swimmingImg from "../../assets/swimming.png"
import classImg from "../../assets/class.png"
import playgroundImg from "../../assets/playground.png"

const Qzone = () => {
  return (
    <div className='bg-base-200 mt-8 p-3 rounded-2xl'>
      <h2 className='text-[20px] font-semibold'>Q-Zone</h2>
      <figure>
        <img className="mt-4" src={swimmingImg} alt="" />
        <img className="my-6" src={classImg} alt="" />
        <img src={playgroundImg} alt="" />
      </figure>
    </div>
  )
}

export default Qzone