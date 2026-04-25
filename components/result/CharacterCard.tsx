"use client";

interface Props {
  code: string;
  heroName: string;
  episode: string;
  playerName: string;
}

export default function CharacterCard({ code, heroName, episode, playerName }: Props) {
  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-amber-900/50 rounded-2xl p-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none select-none flex items-center justify-center text-[12rem] font-black text-amber-400 leading-none">
        {code[0]}
      </div>

      <div className="relative space-y-5">
        {/* Code badge */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-amber-500/70 text-xs tracking-widest mb-1">POTENTIAL CODE</p>
            <p className="text-5xl font-black text-amber-400 tracking-widest leading-none">{code}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-500 text-xs mb-0.5">冒険者</p>
            <p className="text-white font-bold">{playerName}</p>
          </div>
        </div>

        {/* Hero name */}
        <div className="border-t border-amber-900/40 pt-4">
          <p className="text-gray-500 text-xs mb-1">異世界での称号</p>
          <p className="text-amber-300 text-xl font-bold">「{heroName}」</p>
        </div>

        {/* Episode */}
        <div className="bg-black/20 rounded-lg px-4 py-3 border-l-2 border-amber-700">
          <p className="text-gray-300 text-sm leading-relaxed">{episode}</p>
        </div>
      </div>
    </div>
  );
}
