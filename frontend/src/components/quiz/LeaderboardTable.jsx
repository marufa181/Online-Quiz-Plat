export default function LeaderboardTable({ attempts }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Student</th>
            <th>Score</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {attempts.map((attempt, index) => (
            <tr key={attempt._id || attempt.id}>
              <td>{index + 1}</td>
              <td>{attempt.student?.name || 'Unknown'}</td>
              <td>{attempt.score}/{attempt.maxScore}</td>
              <td>{attempt.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
