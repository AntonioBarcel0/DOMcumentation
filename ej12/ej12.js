const { Fragment } = require("react/jsx-runtime");

const form = document.getElementById('form');
const field1 = document.getElementById('field1');
const field2 = document.getElementById('field2');
const field3 = document.getElementById('field3');
const box = document.getElementById('box');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const p1 = document.createElement('p');
    p1.textContent = field1.value;

    const p2 = document.createElement('p');
    p1.textContent = field2.value;

    const p3 = document.createElement('p');
    p1.textContent = field3.value;

    box.innerHTML = '';
    box.appendChild(p1);
    box.appendChild(p2);
    box.appendChild(p3);
    
})