import { useState, useRef } from "react";
import ResultModal from "./ResultModal";

// let timer; // for use case in video secton 8 number 139

export default function TimerChallenge({ title, targetTime }) {
  const [timerStarted, setTimerStarting] = useState(false);
  const [timerExpired, setTimerExpired] = useState(false);

  const timer = useRef();
  const dialog = useRef();

  function handlerStartTimer() {
    timer.current = setTimeout(() => {
      setTimerExpired(true);
      setTimerStarting(false);
      dialog.current.showModal();
    }, targetTime * 1000);

    setTimerStarting(true);
  }

  function hanlderStopTimer() {
    console.log("HAHAHAH STOP");
    clearTimeout(timer.current);
    setTimerStarting(false);
  }

  return (
    <>
      {/* dialog by default is hidden so this is because need to render and ref prop work verry well */}
      <ResultModal ref={dialog} result="Won" timeTarget={targetTime} />
      <section className="challenge">
        <h2>{title}</h2>
        {timerExpired && <p> You Lost </p>}
        <p className="challenge-time">
          {targetTime} second{targetTime > 1 ? "s" : ""}
        </p>
        <p>
          <button onClick={timerStarted ? hanlderStopTimer : handlerStartTimer}>
            {" "}
            {timerStarted ? "Stop" : "Start"} Challenge
          </button>
        </p>
        <p className={timerStarted ? "active " : undefined}>
          {timerStarted ? "Timer Running..." : "Timer Inactive"}
        </p>
      </section>
    </>
  );
}
