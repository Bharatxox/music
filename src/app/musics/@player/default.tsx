import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import React from "react";

const Default = () => {
  return (
    <div className="fixed bottom-0 left-[35%] w-[40rem] bg-[#171717] p-4 flex items-center justify-between text-white">
      {/* Album cover */}
      <div className="w-16 h-16 bg-gray-700 rounded-md"></div>

      {/* Controls */}
      <div className="flex flex-col items-center flex-1 px-4">
        {/* Play / Skip buttons */}
        <div className="flex items-center gap-6 mb-2">
          <SkipBack
            size={24}
            className="cursor-pointer hover:text-gray-300 transition-colors"
          />
          <Play
            size={24}
            className="cursor-pointer hover:text-gray-300 transition-colors"
          />
          <Pause
            size={24}
            className="cursor-pointer hover:text-gray-300 transition-colors"
          />
          <SkipForward
            size={24}
            className="cursor-pointer hover:text-gray-300 transition-colors"
          />
        </div>

        {/* Timeline */}
        <div className="flex items-center gap-4 text-gray-400 w-full">
          <span>2:21</span>
          <div className="relative flex-1 h-1 bg-gray-700 rounded-md">
            <div
              className="absolute top-0 left-0 h-1 bg-white rounded-md"
              style={{ width: "50%" }}
            />
            <input
              type="range"
              className="absolute top-0 left-0 w-full h-1 bg-transparent cursor-pointer"
            />
          </div>
          <span>3:11</span>
        </div>
      </div>
    </div>
  );
};

export default Default;
