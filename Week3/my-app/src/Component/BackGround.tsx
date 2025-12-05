import bgImage from '../Component/bgi.png';

const BackGround = () => {
  return (
    <div className="absolute inset-0 w-full h-full min-h-screen overflow-hidden">
      <img
        className="w-full h-full min-h-screen object-cover object-center"
        src={bgImage}
        alt="Background"
      />
    </div>
  )
}

export default BackGround