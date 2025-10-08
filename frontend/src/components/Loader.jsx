import { LuLoader } from "react-icons/lu";

const Loader = () => {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-cyan-900">
      <LuLoader className="text-white text-6xl animate-spin opacity-90 transition-opacityd duration-1000" />
    </div>
  );
};

export default Loader;
