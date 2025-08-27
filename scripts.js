const gridContainer = document.getElementById('grid');
const createGridButton = document.getElementById('createGrid');
const clearGridButton = document.getElementById('clearGrid');
const gridSizeInput = document.getElementById('gridSize');

function createGrid(size) {
    gridContainer.innerHTML = '';
    const squareSize = 400 / size;

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement('div');
        square.classList.add('square');
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        square.addEventListener('mouseover', () => {
            square.style.backgroundColor = '#3498db';
        });
        gridContainer.appendChild(square);
    }
}

createGridButton.addEventListener('click', () => {
    const size = parseInt(gridSizeInput.value);
    if (size >= 1 && size <= 100) {
        createGrid(size);
    } else {
        alert('Please enter a number between 1 and 100.');
    }
});

clearGridButton.addEventListener('click', () => {
    gridContainer.innerHTML = '';
    gridSizeInput.value = 16; 
    createGrid(16);
});

createGrid(16);
