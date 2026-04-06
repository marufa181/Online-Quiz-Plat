export default function TimerBar({ remainingSeconds, progress }) {
  const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
  const seconds = String(remainingSeconds % 60).padStart(2, '0');

  return (
    <div className="timer-card">
      <div className="timer-row">
        <span>Time Remaining</span>
        <strong>{minutes}:{seconds}</strong>
      </div>
      <div className="timer-track">
        <div className="timer-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
