import api from './api';

export async function fetchQuizzes() {
  const response = await api.get('/quizzes');
  return response.data.data.quizzes;
}

export async function fetchQuiz(quizId) {
  const response = await api.get(`/quizzes/${quizId}`);
  return response.data.data;
}

export async function createQuiz(payload) {
  const response = await api.post('/quizzes', payload);
  return response.data.data.quiz;
}

export async function updateQuiz(quizId, payload) {
  const response = await api.put(`/quizzes/${quizId}`, payload);
  return response.data.data.quiz;
}

export async function deleteQuiz(quizId) {
  await api.delete(`/quizzes/${quizId}`);
}

export async function addQuestion(quizId, payload) {
  const response = await api.post(`/questions/quiz/${quizId}`, payload);
  return response.data.data.question;
}

export async function fetchQuestions(quizId) {
  const response = await api.get(`/questions/quiz/${quizId}`);
  return response.data.data.questions;
}
