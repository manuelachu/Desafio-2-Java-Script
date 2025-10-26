
{
    const imagen = document.getElementById('imagenPrincipal');
    const CLASE_BORDE = 'borde-rojo';

    imagen.addEventListener('click', function() {
        if (imagen.classList.contains(CLASE_BORDE)) {
            imagen.classList.remove(CLASE_BORDE);
        } else {
            imagen.classList.add(CLASE_BORDE);
        }
    });
}


{
    const digito1 = document.getElementById('digito1');
    const digito2 = document.getElementById('digito2');
    const digito3 = document.getElementById('digito3');
    const btnIngresar = document.getElementById('btnIngresar');
    const resultadoP = document.getElementById('resultadoPassword');

    function verificarPassword() {
        resultadoP.className = '';
        
        const passwordIngresado = digito1.value + digito2.value + digito3.value;
        
        if (passwordIngresado === '911') {
            resultadoP.textContent = "password 1 correcto";
            resultadoP.classList.add('correcto');
            
        } else if (passwordIngresado === '714') {
            resultadoP.textContent = "password 2 es correcto";
            resultadoP.classList.add('correcto');

        } else {
            resultadoP.textContent = "password incorrecto";
            resultadoP.classList.add('incorrecto');
        }
    }

    btnIngresar.addEventListener('click', verificarPassword);
}


{
    const input1 = document.getElementById('cantidad1');
    const input2 = document.getElementById('cantidad2');
    const input3 = document.getElementById('cantidad3');
    const btnVerificar = document.getElementById('btnVerificarStickers');
    const resultadoStickers = document.getElementById('resultadoStickers');

    function calcularStickers() {
        resultadoStickers.className = '';
        
        
        const cant1 = parseInt(input1.value) || 0;
        const cant2 = parseInt(input2.value) || 0;
        const cant3 = parseInt(input3.value) || 0;
        
        const sumaStickers = cant1 + cant2 + cant3;
        const LIMITE = 10;
        
        if (sumaStickers <= LIMITE) {
            resultadoStickers.textContent = `Llevas ${sumaStickers} stickers`;
            resultadoStickers.classList.add('correcto');
            
        } else {
            resultadoStickers.textContent = "Llevas demasiados stickers";
            resultadoStickers.classList.add('incorrecto');
        }
    }

    btnVerificar.addEventListener('click', calcularStickers);
}