export default function ResultModal({ref, result, timeTarget }) {
  return (
    // dialog is hide by default so add props "open" to show it but without dim background
    <dialog ref={ref} className="result-modal" > 
      <h2>You {result}</h2>
      <p>
        The target time was <strong>{timeTarget} seconds.</strong>
      </p>
      <p>
        You stopped the time with <strong>X seconds left.</strong>
      </p>
      <form method="dialog">
        <button>Close</button>
      </form>
    </dialog>
  );
}
