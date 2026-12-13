// components/GameCard.tsx
import Link from "next/link";
import type { GameManifest } from "@/lib/games/types";

interface GameCardProps {
  game: GameManifest;
}

export default function GameCard({ game }: GameCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-400 hover:shadow-md">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${game.badgeColor}`}>
            {game.engine}
          </span>
          <span className="text-xs font-medium text-slate-500">
            {game.minPlayers === game.maxPlayers
              ? `${game.maxPlayers}인 전용`
              : `${game.minPlayers}~${game.maxPlayers}인`}
          </span>
        </div>

        <h2 className="text-xl font-bold text-slate-900">{game.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{game.description}</p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-semibold text-slate-500">
          {game.entryFee > 0 ? `참가비 ${game.entryFee} 코인` : "무료 연습"}
        </span>
        <Link
          href={`/play/${game.id}`}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          런처로 실행
        </Link>
      </div>
    </article>
  );
}
