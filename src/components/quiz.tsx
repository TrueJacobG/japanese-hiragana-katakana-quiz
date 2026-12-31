import { useEffect, useState } from "react";
import Main from "./main";
import { getRandomSign } from "../utils/getRandomSign";
import { handleKeyDown } from "../utils/handleKeyDown";
import { getPoints } from "../utils/pointsUtils";
import { HIRAGANA, KATAKANA } from "../utils/symbols";

export type Mode = "all" | "hiragana" | "katakana";

const pickSign = (mode: Mode) => {
  const useHiragana = mode === "all" ? Math.random() < 0.5 : mode === "hiragana";
  const [result, sign] = getRandomSign(useHiragana ? HIRAGANA : KATAKANA);
  const name = useHiragana ? "Hiragana" : "Katakana";
  return { result, sign, alphabet: mode === "all" ? name.toUpperCase() : name };
};

const Quiz = ({ mode }: { mode: Mode }) => {
  const [input, setInput] = useState("");
  const [showCorrectResult, setShowCorrectResult] = useState(false);
  const [question, setQuestion] = useState({ result: "", sign: "", alphabet: "" });
  const [points, setPoints] = useState(getPoints);
  const [canGetPoints, setCanGetPoints] = useState(true);

  const prepareNewSign = () => {
    setQuestion(pickSign(mode));
    setInput("");
  };

  useEffect(prepareNewSign, [mode]);

  return (
    <Main
      points={points}
      alphabet={question.alphabet}
      sign={question.sign}
      showCorrectResult={showCorrectResult}
      correctResult={question.result}
      input={input}
      setInput={setInput}
      handleKeyDown={(event) =>
        handleKeyDown(event, input, question.result, setShowCorrectResult, canGetPoints, setPoints, setCanGetPoints, prepareNewSign, setInput)
      }
    />
  );
};

export default Quiz;
