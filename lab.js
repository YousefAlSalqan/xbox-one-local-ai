const calculator = document.querySelector('#calc');
const rate = document.querySelector('#rate');
const tokens = document.querySelector('#tokens');
const tokenCount = document.querySelector('#token-count');
const duration = document.querySelector('#duration');

calculator.addEventListener('input', () => {
  tokenCount.value = tokens.value;
  const seconds = Number(tokens.value) / Number(rate.value);
  duration.value = `${seconds.toFixed(1)} seconds`;
});
