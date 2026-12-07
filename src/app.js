import { calculateGrade } from './grades.js';
const form = document.querySelector('#grade-form');
const field = document.querySelector('#score');
const result = document.querySelector('#result');
const status = document.querySelector('#status');
const meter = document.querySelector('#meter');
const error = document.querySelector('#error');
form.addEventListener('submit', event => {
  event.preventDefault();
  try {
    const raw = field.value.trim();
    const data = calculateGrade(raw === '' ? NaN : Number(raw));
    error.textContent = '';
    result.textContent = data.grade;
    status.textContent = `${data.score}/100 · ${data.passed ? 'Passed' : 'Failed'}`;
    meter.value = data.score;
    result.dataset.state = data.passed ? 'pass' : 'fail';
  } catch (e) {
    error.textContent = e.message;
    result.textContent = '—'; status.textContent = 'Awaiting a valid score'; meter.value = 0; delete result.dataset.state;
  }
});
form.addEventListener('reset', () => {
  result.textContent = '—'; status.textContent = 'Awaiting your score'; error.textContent = ''; meter.value = 0; delete result.dataset.state;
});
