import { Html } from "@react-three/drei";
const Loader = () => {
  return (
    <Html>
      <div className="flex justify-center items-center">
        {/* animate-spin: 
     This triggers a built-in Tailwind CSS keyframe animation. 
     Under the hood, it injects standard CSS equivalent to:
       @keyframes spin {
          from { transform: rotate(0deg); }       
          to { transform: rotate(360deg);   }
        }
  animation: spin 1s linear infinite; */}

        <div className="w-20 h-20 border-8  border-blue-500/20 border-t-red-500/70  rounded-full animate-spin" />
      </div>
    </Html>
  );
};

export default Loader;
