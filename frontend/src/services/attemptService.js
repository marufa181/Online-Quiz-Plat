import api from './api';

export async function startAttempt(quizId) {
  const response = await api.post(`/attempts/${quizId}/start`);
  return response.data.data;
}

export async function submitAttempt(attemptId, answers) {
  const response = await api.post(`/attempts/${attemptId}/submit`, { answers });
  return response.data.data.attempt;
}

export async function fetchAttempt(attemptId) {
  const response = await api.get(`/attempts/${attemptId}`);
  return response.data.data.attempt;
}
