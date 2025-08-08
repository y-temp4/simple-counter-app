const countDisplay = document.getElementById('count-display');
const incrementButton = document.getElementById('increment-button');
const decrementButton = document.getElementById('decrement-button');

let count = 0;

incrementButton.addEventListener('click', () => {
    count++;
    countDisplay.textContent = count;
});

decrementButton.addEventListener('click', () => {
    count--;
    countDisplay.textContent = count;
});
