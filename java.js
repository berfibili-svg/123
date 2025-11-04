const palabra = "TEAMO";
let aciertos = [false, false, false, false, false];
let fallos = 0;
const maxFallos = 6;

const cajitas = document.querySelectorAll(".caja");
const mensaje = document.getElementById("mensaje");
const fallosP = document.getElementById("fallos");
const input = document.getElementById("letraInput");
const btn = document.getElementById("comprobarBtn");
const canvas = document.getElementById("ahorcadoCanvas");
const ctx = canvas.getContext("2d");

btn.addEventListener("click", comprobarLetra);
input.addEventListener("keypress", function(e) {
    if(e.key === "Enter") comprobarLetra();
});

function comprobarLetra() {
    const letra = input.value.toUpperCase();
    input.value = "";

    if (!letra.match(/[A-Z]/)) {
        mensaje.textContent = "❌ Solo letras válidas";
        return;
    }

    let acerto = false;
    for (let i = 0; i < palabra.length; i++) {
        if (palabra[i] === letra && !aciertos[i]) {
            aciertos[i] = true;
            cajitas[i].textContent = letra;
            acerto = true;
        }
    }

    if (acerto) {
        mensaje.textContent = "❤️ Muy bien mi vida";
    } else {
        fallos++;
        mensaje.textContent = "💔 Venga, tú puedes amor";
        fallosP.textContent = `Fallos: ${fallos} / ${maxFallos}`;
        dibujarAhorcado(fallos);
    }

    if (aciertos.every(Boolean)) {
        mensaje.textContent = "🎉 ¡Ganaste! Redirigiendo...";
        setTimeout(() => window.location.href = "etapa4.html", 1000);
    }

    if (fallos >= maxFallos) {
        mensaje.textContent = `😢 ¡Perdiste! La palabra era ${palabra}. Redirigiendo...`;
        setTimeout(() => window.location.href = "etapa4.html", 1000);
    }
}

function dibujarAhorcado(fallos) {
    ctx.strokeStyle = "#ff1493";
    ctx.lineWidth = 3;

    switch(fallos) {
        case 1:
            // Base
            ctx.beginPath();
            ctx.moveTo(10,190);
            ctx.lineTo(190,190);
            ctx.stroke();
            break;
        case 2:
            // Poste vertical
            ctx.beginPath();
            ctx.moveTo(50,190);
            ctx.lineTo(50,10);
            ctx.stroke();
            break;
        case 3:
            // Poste horizontal
            ctx.beginPath();
            ctx.moveTo(50,10);
            ctx.lineTo(150,10);
            ctx.stroke();
            break;
        case 4:
            // Soga
            ctx.beginPath();
            ctx.moveTo(150,10);
            ctx.lineTo(150,40);
            ctx.stroke();
            break;
        case 5:
            // Cabeza
            ctx.beginPath();
            ctx.arc(150, 55, 15, 0, Math.PI * 2);
            ctx.stroke();
            break;
        case 6:
            // Cuerpo
            ctx.beginPath();
            ctx.moveTo(150,70);
            ctx.lineTo(150,130);
            ctx.stroke();
            // Brazos
            ctx.moveTo(150,80);
            ctx.lineTo(130,100);
            ctx.moveTo(150,80);
            ctx.lineTo(170,100);
            // Piernas
            ctx.moveTo(150,130);
            ctx.lineTo(130,160);
            ctx.moveTo(150,130);
            ctx.lineTo(170,160);
            ctx.stroke();
            break;
    }
}

boxes.forEach((box, index) => {
  if(index===0) box.classList.add('show');

  box.addEventListener('click', () => {
    if(box.classList.contains('open')) return;
    box.classList.add('open');

    if(index < boxes.length -1){
      const nextBox = boxes[index+1];
      nextBox.style.zIndex = 10 + index; // asegurar que esté arriba
      setTimeout(()=> nextBox.classList.add('show'), 600);
    } else {
      setTimeout(()=>{
        message.classList.add('show');
        // Confeti
        for(let i=0;i<30;i++){
          const confetti = document.createElement('div');
          confetti.classList.add('confetti');
          confetti.style.setProperty('--rand', Math.random());
          confetti.style.left = Math.random()*window.innerWidth + 'px';
          document.body.appendChild(confetti);
          setTimeout(()=> confetti.remove(), 2000);
        }
      }, 600);
    }
  });
});
