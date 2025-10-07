import { Header } from "@/components/header";
import { GameView } from "@/components/game-view";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <GameView />
      </main>
    </div>
  );
}
