"use strict";
const tytulInput = document.getElementById('tytul');
const dataInput = document.getElementById('data');
const lista = document.getElementById('lista');
const przyciskDodaj = document.getElementById('guzikDodaj');
console.log('zaladowano', przyciskDodaj);
przyciskDodaj.addEventListener('click', () => {
    if (!tytulInput.value || !dataInput.value) {
        return;
    }
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.textContent = `${tytulInput.value} -> ${dataInput.value}`;
    lista.appendChild(li);
    tytulInput.value = '';
    dataInput.value = '';
});
