"use client";
import { useEffect, useState } from "react";
import { wordleData } from "./wordleData";
import _ from "lodash";
import Image from "next/image";
import { Confetti } from "./confetti";

// will keep al the key in upercase

const MAX_GUESSES = 5;
const MAX_WORD_LENGTH = 5;

export default function Home() {
  const [gameStatus, setGameStatus] = useState<"playing" | "won" | "lost">(
    "playing"
  );
  const [solution, setSolution] = useState<string>("HELLO");
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState<string>("");
  const [rightAlphabets, setRightAlphabets] = useState<string[]>([]);
  const [wrongAlphabets, setWrongAlphabets] = useState<string[]>([]);
  const [wrongPositions, setWrongPositions] = useState<string[]>([]);

  useEffect(() => {
    guesses.forEach((guess) => {
      guess.split("").forEach((letter, index) => {

        if (letter === solution[index]) {

          console.log("correct", letter, index);
          setRightAlphabets((prev) => {
            if (prev.includes(letter)) {
              return prev;
            }
            return [...prev, letter.toUpperCase()];
          });
          return;
        }

        if(letter !== solution[index] && solution.includes(letter)){
          console.log("wrong position", letter, index);
          setWrongPositions((prev) => {
            if (prev.includes(letter)) {
              return prev;
            }
            return [...prev, letter.toUpperCase()];
          });
          return;
        }

        if(!solution.includes(letter)){
          setWrongAlphabets((prev) => {
            if (prev.includes(letter)) {
              return prev;
            }
            return [...prev, letter.toUpperCase()];
          });
          return;
        }
        return;
      });
    });
  }, [guesses]);

  // listening to current guess and change game state

  const alphabetEvent = (letter: string) => {
    if (gameStatus !== "playing") {
      return;
    }

    // game finished
    if (guesses.length >= MAX_GUESSES) {
      setGameStatus("lost");
      return;
    }

    if (letter === "Backspace" && currentGuess.length >= 0) {
      setCurrentGuess((prev) => prev.slice(0, -1));
      return;
    }

    if (
      letter === "Enter"
    ) {

      if(currentGuess.length !== MAX_WORD_LENGTH){
        return;
      }

      const nextGuessNumber = guesses.length + 1;
      setGuesses((prev) => [...prev, currentGuess.toUpperCase()]);

      //for last item
      if (nextGuessNumber === MAX_GUESSES) {
        currentGuess.toLowerCase() === solution.toLowerCase()
          ? setGameStatus("won")
          : setGameStatus("lost");
        setCurrentGuess("");
        return;
      }

      if (currentGuess.toLowerCase() === solution.toLowerCase()) {
        setGameStatus("won");
      }
      setCurrentGuess("");
      return;
    }

    if (currentGuess.length >= MAX_WORD_LENGTH) {
      return;
    }

    const key = letter.toUpperCase();
    if (currentGuess.length < MAX_WORD_LENGTH) {
      setCurrentGuess((prev) => prev + key);
    }
  };

  useEffect(() => {
    const keyDownHandler = (event: KeyboardEvent) => {
      // only allow playing state

      const regex = /^[a-z]$/i;
      if (
        !regex.test(event.key) &&
        event.key !== "Enter" &&
        event.key !== "Backspace"
      ) {
        console.log("not a letter");
        return;
      }

      alphabetEvent(event.key);
    };
    window.addEventListener("keydown", keyDownHandler);
    return () => window.removeEventListener("keydown", keyDownHandler);
  }, [currentGuess, guesses, gameStatus]);

  const setRandomWord = () => {
    const randomWord = _.sample(wordleData) || "ARISE";
    setSolution(randomWord.toUpperCase());
  };

  // set randomWord on start
  useEffect(() => {
    setRandomWord();
    setGameStatus("playing");
  }, []);

  const handleReset = () => {
    setGameStatus("playing");
    setGuesses([]);
    setCurrentGuess("");
    setRightAlphabets([]);
    setWrongAlphabets([]);
    setWrongPositions([]);
    setRandomWord();
  };

  return (
    <div className="flex flex-col justify-center items-center gap-10 ">
      <div className="flex flex-col gap-2">
        <div className="flex gap-2 items-center justify-center">
          <Image src="/chompy-transparent.png" alt="logo" width={100} height={100} />
        </div>
        <GameStatusBar
          gameStatus={gameStatus}
          correctWord={solution}
          onReset={handleReset}
        />
        {guesses.map((guess, index) => (
          <GuessRow key={index} word={guess} answer={solution} />
        ))}
        {guesses.length < MAX_GUESSES && <Row word={currentGuess} />}
        {MAX_GUESSES - guesses.length > 0 &&
          Array.from({ length: MAX_GUESSES - guesses.length - 1 }).map(
            (_, index) => <EmptyRow key={index} />
          )}
      </div>
      {gameStatus === "won" && <Confetti />}
      <VirtualKeyboard sendAlphabet={alphabetEvent} rightAlphabets={rightAlphabets} wrongAlphabets={wrongAlphabets} wrongPositions={wrongPositions} />
    </div>
  );
}

const Row = ({ word }: { word: string }) => {
  return (
    <div className="flex gap-2">
      {word.split("").map((letter: string, index: number) => (
        <WordBlock key={index} letter={letter} type="empty" />
      ))}
      {Array.from({ length: MAX_WORD_LENGTH - word.length }).map((_, index) => (
        <WordBlock key={index} letter="" type="empty" />
      ))}
    </div>
  );
};

const GuessRow = ({ word, answer }: { word: string; answer: string }) => {
  return (
    <div className="flex gap-2">
      {word.split("").map((letter: string, index: number) => (
        <WordBlock
          key={index}
          letter={letter}
          type={
            letter === answer[index]
              ? "correct"
              : answer.includes(letter)
              ? "wrongPosition"
              : "wrong"
          }
        />
      ))}
      {Array.from({ length: MAX_WORD_LENGTH - word.length }).map((_, index) => (
        <WordBlock key={index} letter="" type="empty" />
      ))}
    </div>
  );
};

const WordBlock = ({
  letter,
  type,
}: {
  letter: string;
  type: "correct" | "wrong" | "wrongPosition" | "empty";
}) => {
  const bgColor = {
    correct: "bg-green-500",
    wrong: "bg-red-500",
    wrongPosition: "bg-yellow-500",
    empty: "",
  }[type];
  return (
    <div
      className={`flex p-1 font-bold text-4xl border-2 border-gray-300 rounded-md aspect-square items-center justify-center uppercase h-16 w-16 ${bgColor}`}
    >
      {letter}
    </div>
  );
};

const EmptyRow = () => {
  return (
    <div className="flex gap-2">
      {Array.from({ length: MAX_WORD_LENGTH }).map((_, index) => (
        <WordBlock key={index} letter="" type="empty" />
      ))}
    </div>
  );
};

const GameStatusBar = ({
  gameStatus,
  correctWord,
  onReset,
}: {
  gameStatus: "playing" | "won" | "lost";
  correctWord: string;
  onReset: () => void;
}) => {
  if (gameStatus !== "playing") {
    return (
      <TextHandler
        text={
          gameStatus === "won"
            ? "You won!"
            : `You lost! The correct word was ${correctWord}.`
        }
        onReset={onReset}
      />
    );
  }
  return <Timer onReset={onReset} />;
};

const TextHandler = ({
  text,
  onReset,
}: {
  text: string;
  onReset: () => void;
}) => {
  return (
    <div className="flex gap-2 justify-between items-center">
      <p className="text-2xl font-bold wrap-break-word max-w-60">{text}</p>

      <button
        className="bg-blue-500 text-white p-2 rounded-md"
        onClick={onReset}
      >
        Reset
      </button>
    </div>
  );
};

const Timer = ({ onReset }: { onReset: () => void }) => {
  const [time, setTime] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(time + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [time]);

  const handleReset = () => {
    setTime(0);
    onReset();
  };

  return (
    <div className="flex gap-2 justify-between items-center">
      <p className="text-2xl font-bold ">Time: {time}s</p>
      <button
        className="bg-blue-500 text-white p-2 rounded-md"
        onClick={(e) => {
          (e.target as HTMLButtonElement).blur();
          handleReset();
        }}
      >
        Reset
      </button>
    </div>
  );
};

const VirtualKeyboard = ({
  sendAlphabet,
  rightAlphabets,
  wrongAlphabets,
  wrongPositions,
}: {
  sendAlphabet: (letter: string) => void;
  rightAlphabets: string[];
  wrongAlphabets: string[];
  wrongPositions: string[];
}) => {
  const qwertyRows = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M"],
    ["Enter", "Backspace"],
  ];

  const handleClick = (letter: string) => {
    sendAlphabet(letter);
  };
  return (
    <div className="flex flex-col  gap-2 justify-center items-center">
      {qwertyRows.map((row, index) => (
        <div key={index} className="flex gap-2 justify-center items-center">
          {row.map((letter, index) => {
            const bgColor = () =>{
              if(rightAlphabets.includes(letter)){
                return "bg-green-500";
              }
              if(wrongAlphabets.includes(letter)){
                return "bg-red-500";
              }
              if(wrongPositions.includes(letter)){
                return "bg-yellow-500";
              }
              return "bg-blue-500";
            }
            return (
              <button
                key={index}
                className={`${bgColor()} text-white p-2 rounded-sm h-8 text-2xl uppercase aspect-square flex items-center justify-center`}
                onClick={() => handleClick(letter)}
              >
                {letter}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};
