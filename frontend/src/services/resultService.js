import api from './api';

export async function fetchHistory() {
  const response = await api.get('/results/history');
  return response.data.data.attempts;
}

export async function fetchResult(attemptId) {
  const response = await api.get(`/results/${attemptId}`);
  return response.data.data.attempt;
}

export async function fetchQuizResults(quizId) {
  const response = await api.get(`/results/quiz/${quizId}`);
  return response.data.data;
}
