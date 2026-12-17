const tytulInput = document.getElementById('tytul') as HTMLInputElement;
const dataInput = document.getElementById('data') as HTMLInputElement;
const lista = document.getElementById('lista') as HTMLUListElement;
const przyciskDodaj = document.getElementById('guzikDodaj') as HTMLButtonElement;
console.log('zaladowano', przyciskDodaj);
przyciskDodaj.addEventListener('click', () => {
    if(!tytulInput.value || !dataInput.value){
        return;
    }
    const li = document.createElement('li');
    li.className='list-group-item';
    li.textContent=`${tytulInput.value} -> ${dataInput.value}`;
    lista.appendChild(li);

    tytulInput.value='';
    dataInput.value='';
})