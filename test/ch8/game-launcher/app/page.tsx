// app/page.tsx
import GameCard from "@/components/GameCard";
import { GAME_MANIFESTS } from "@/lib/games/manifest";

export default function LauncherHomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <header className="mb-8">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
          Next.js 16 게임런처
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
          보그쌤의 멀티플레이어 게임런처
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          바닐라 Canvas, Konva.js, Phaser 3로 만든 4종의 게임을 하나의 manifest와 bridge 규약으로 실행합니다.
        </p>
      </header>

      <section className="grid gap-5 sm:grid-cols-2">
        {GAME_MANIFESTS.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </section>
    </main>
  );
}
