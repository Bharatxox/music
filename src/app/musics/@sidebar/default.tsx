import { Clock, Home, TrendingUp } from "lucide-react";
import Image from "next/image";
import React from "react";

interface SongData {
  id: number;
  imageUrl: string;
  songName: string;
  artist: string;
}

const Default = () => {
  const songs: SongData[] = [
    {
      id: 1,
      imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      songName: "Shape of You",
      artist: "Ed Sheeran",
    },
    {
      id: 2,
      imageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
      songName: "Blinding Lights",
      artist: "The Weeknd",
    },
    {
      id: 3,
      imageUrl: "https://images.unsplash.com/photo-1521747116042-5a810fda9664",
      songName: "Believer",
      artist: "Imagine Dragons",
    },
    {
      id: 4,
      imageUrl: "https://images.unsplash.com/photo-1495567720989-cebdbdd97913",
      songName: "Levitating",
      artist: "Dua Lipa",
    },
    {
      id: 5,
      imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      songName: "Smells Like Teen Spirit",
      artist: "Nirvana",
    },
  ];
  return (
    <aside className="w-64 bg-[#111111] text-white flex flex-col justify-between p-4 min-h-screen">
      {/* Menu Section */}
      <section>
        <h2 className="text-xl font-bold">MENU</h2>
        <nav className="mt-4">
          <ul>
            <li className="flex items-center gap-2 p-2 hover:bg-[#171717] rounded-md cursor-pointer">
              <Home /> Discover
            </li>
            <li className="flex items-center gap-2 p-2 hover:bg-[#171717] rounded-md cursor-pointer">
              <TrendingUp /> Trending
            </li>
            <li className="flex items-center gap-2 p-2 hover:bg-[#171717] rounded-md cursor-pointer">
              <Clock /> Recent
            </li>
          </ul>
        </nav>
      </section>

      {/* Favorite Songs */}
      <section>
        <h2 className="mt-6 text-xl font-bold">FAVORITE</h2>
        <ul className="mt-2 mb-[2rem]">
          {songs.map((song) => (
            <li
              key={song.id}
              className="flex mt-[1.5rem] gap-4 items-center cursor-pointer hover:bg-[#171717] p-2 rounded-md"
            >
              <Image
                src={song.imageUrl}
                alt={song.songName}
                width={50}
                height={50}
                className="h-12 w-12 rounded-md object-cover"
              />
              <div>
                <p className="text-white text-sm font-semibold">
                  {song.songName}
                </p>
                <p className="text-xs text-gray-400">{song.artist}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
};

export default Default;
