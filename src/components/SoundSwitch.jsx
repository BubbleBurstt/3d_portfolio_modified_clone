import { Link } from "react-router-dom";
import { soundoff, soundon } from "../assets/icons";
import Tropicana from "../assets/tropicana.mp3";
import { useEffect, useRef, useState } from "react";
const SoundSwitch = () => {
  const [showToolTip, setShowToolTip] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const audioRef = useRef(new Audio(Tropicana));
  useEffect(() => {
    audioRef.current.volume = 0.4;
    audioRef.current.loop = true;
    if (isPlayingMusic) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlayingMusic]);
  return (
    <div className="fixed bottom-2 left-2 group flex flex-col items-start gap-2">
      <div
        className={`${showToolTip ? "block" : "hidden"} md:hidden md:group-hover:block bg-slate-500/10 backdrop-blur-md border border-white/20 text-black text-xs p-3 rounded-xl shadow-2xl max-w-xs mb-1`}
      >
        <p>
          Music from #Uppbeat (free for Creators!):
          <br />
          <Link
            to={"https://uppbeat.io/t/soundroll/tropicana"}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-600"
          >
            https://uppbeat.io/t/soundroll/tropicana
          </Link>
          <br />
          License code: Y2JTUMNU7SBWTY1L
        </p>
      </div>
      <img
        src={isPlayingMusic ? soundon : soundoff}
        alt="soundBtn"
        className="w-10 h-10 cursor-pointer object-contain"
        onClick={() => {
          setIsPlayingMusic(!isPlayingMusic);
          setShowToolTip(true);

          setTimeout(() => {
            setShowToolTip(false);
          }, 3000);
        }}
      />
    </div>
  );
};

export default SoundSwitch;
