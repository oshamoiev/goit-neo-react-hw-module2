import "./App.css";
import Description from "../Description/Description.jsx";
import Options from "../Options/Options.jsx";
import Feedback from "../Feedback/Feedback.jsx";
import { useEffect, useState } from "react";

const FEEDBACK_KEY = "feedback";

function App () {
  const [feedback, setFeedback] = useState(() => {
    const storedFeedback = localStorage.getItem(FEEDBACK_KEY);

    if (storedFeedback) {
      return JSON.parse(storedFeedback);
    }

    return {
      good: 0,
      neutral: 0,
      bad: 0
    };
  });

  useEffect(() => {
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify(feedback));
  }, [feedback]);

  const updateFeedback = (feedbackType) => {
    setFeedback(
      (prevFeedback) => ({
        ...prevFeedback,
        [feedbackType]: prevFeedback[feedbackType] + 1
      })
    );
  };

  const resetFeedback = () => {
    setFeedback({
      good: 0,
      neutral: 0,
      bad: 0
    });
  };

  const totalFeedback = feedback.good + feedback.neutral + feedback.bad;
  const positiveFeedback = Math.round((feedback.good / totalFeedback) * 100);

  return (
    <>
      <Description />
      <Options totalFeedback={totalFeedback} updateFeedback={updateFeedback} resetFeedback={resetFeedback} />
      {totalFeedback === 0 ? <p>No feedback yet</p> :
        <Feedback feedback={feedback} positiveFeedback={positiveFeedback} />}
    </>
  );
}

export default App;
