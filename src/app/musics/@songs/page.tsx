import { Clock, EllipsisVertical, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const page = async () => {
  type Song = {
    id: number;
    artist: string;
    title: string;
    duration: string; // keeping as string like "3:45", but can also be number in seconds
  };

  const songs: Song[] = [
    {
      id: 1,
      artist: "Arijit Singh",
      title: "Tum Hi Ho",
      duration: "4:22",
    },
    {
      id: 2,
      artist: "Ed Sheeran",
      title: "Shape of You",
      duration: "3:53",
    },
    {
      id: 3,
      artist: "BTS",
      title: "Dynamite",
      duration: "3:20",
    },
    {
      id: 4,
      artist: "Coldplay",
      title: "Yellow",
      duration: "4:29",
    },
  ];

  await new Promise((resolve) =>
    setTimeout(() => {
      resolve("content is currently loading");
    }, 4000)
  );

  return (
    <div className="w-[96%] mx-auto px-4">
      <h2 className="text-3xl text-white mt-8 font-bold mb-6">
        Songs Collections
      </h2>
      <ul className="space-y-4">
        {songs.map((song) => (
          <Link href={`/musics/${song.id}`} key={song.id}>
            <li
              key={song.id}
              className="flex items-center justify-between p-3 hover:bg-[#2A2929] rounded-mg cursor-pointer transition-all duration-200 ease-in-out transform hover:scale-105"
            >
              <div className="flex items-center gap-5">
                <Image
                  src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
                  alt="Image"
                  height={100}
                  width={100}
                  className="h-16 w-16 bg-gray-700 rounded-md shrink-0"
                />
                <div>
                  <p className="text-white font-medium">{song.artist}</p>
                  <p className="text-sm text-gray-400">{song.title}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-gray-400">
                <div className="flex items-center gap-1">
                  <Clock size={16} />
                  <span>{song.duration}</span>
                </div>
                <Heart
                  size={16}
                  className="cursor-pointer hover:text-red-500"
                />
                <button className="cursor-pointer">
                  <EllipsisVertical />
                </button>
              </div>
            </li>
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default page;
