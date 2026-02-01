import { useEffect, useState } from "react";

export const UseGameLogic = (CardValues) => {

  const [cards, setCards] = useState([]);
  const [flippedCards, setflippedCards] = useState([]);
  const [matchedCards, setmatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, SetMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };
  const initializeGame = () => {
    const shuffled = shuffleArray(CardValues);

    const finalCards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));
    setCards(finalCards);
    setIsLocked(false);
    SetMoves(0);
    setScore(0);
    setmatchedCards([]);
    setflippedCards([]);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (card) => {
    // don't allow clicking if the card already flipped or matched

    if (
      card.isFlipped ||
      card.isMatched ||
      isLocked ||
      flippedCards.length === 2
    ) {
      return;
    }

    // update card flipped state

    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        return { ...c, isFlipped: true };
      } else {
        return c;
      }
    });
    setCards(newCards);

    const newflippedCards = [...flippedCards, card.id];
    setflippedCards(newflippedCards);

    // check for match if two cards are flipped

    if (flippedCards.length === 1) {
      setIsLocked(true);
      const firstCard = cards[flippedCards[0]];

      if (firstCard.value === card.value) {
        setTimeout(() => {
          setmatchedCards((prev) => [...prev, firstCard.id, card.id]);

          setScore((prev) => prev + 1);

          setCards((prev) =>
            prev.map((c) => {
              if (c.id === card.id || c.id === firstCard.id) {
                return { ...c, isMatched: true };
              } else {
                return c;
              }
            }),
          );
          setflippedCards([]);
          setIsLocked(false);
        }, 500);
      } else {
        // flipped back card 1, card 2

        setTimeout(() => {
          const flippedBackCard = newCards.map((c) => {
            if (flippedCards.includes(c.id) || c.id === card.id) {
              return { ...c, isFlipped: false };
            } else {
              return c;
            }
          });
          setCards(flippedBackCard);
          setIsLocked(false);
          setflippedCards([]);
        }, 1000);
      }
      SetMoves((prev) => prev + 1);
    }
  };

  const isGameComplete = matchedCards.length === CardValues.length;


  
  return {
    cards,
    score,
    moves,
    isGameComplete,
    initializeGame,
    handleCardClick,
  };
};
