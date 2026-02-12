const botonSi = document.querySelector('.botonsi');
const botonNo = document.querySelector('.botonno');

let escala = 1;
const LIMITE = 3;

botonNo.addEventListener('click', () => {
    if (escala < LIMITE) {
        escala += 0.1;
        
        botonSi.style.transform = `scale(${escala})`;
        botonSi.style.setProperty('--escala', escala);
    }

    if (escala >= LIMITE) {
        botonSi.classList.add('temblar');
    }
});
