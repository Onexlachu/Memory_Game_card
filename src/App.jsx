
import { Card } from "./components/Card";
import { GameHeader } from "./components/GameHeader";
import { WinMessage } from "./components/WinMessage";
import { UseGameLogic } from "./Hooks/UseGameLogic";

const CardValues = [
  "🍌",
  "🍇",
  "🍐",
  "🍑",
  "🍒",
  "🍓",
  "🍍",
  "🥝",
  "🍌",
  "🍇",
  "🍐",
  "🍑",
  "🍒",
  "🍓",
  "🍍",
  "🥝",
];
function App() {
  const { cards, score, moves, isGameComplete, initializeGame, handleCardClick } = UseGameLogic(CardValues);
  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame} />
      {isGameComplete && <WinMessage moves={moves} />}
      <div className="cards-grid">
        {cards.map((card) => (
          <Card card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
}

export default App;
