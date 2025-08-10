// ========== DETECCIÓN DE DISPOSITIVO MÓVIL ==========
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
let typingSpeed = isMobile ? 50 : 30;
let lineDelay = isMobile ? 1500 : 1000;

// ========== CORTINA DE LETRAS (SOLO AL INICIO) ==========
const frase = "HAPPYBIRTHDAY";
const cortina = document.getElementById('cortina');
const duracionTotal = 7000; // 7 segundos

function configurarCortina() {
    const anchoPantalla = window.innerWidth;
    const cantidadColumnas = Math.floor(anchoPantalla / 30);
    
    cortina.innerHTML = '';
    
    for (let i = 0; i < cantidadColumnas; i++) {
        const columna = document.createElement('div');
        columna.className = 'columna';
        
        const letra = frase[Math.floor(Math.random() * frase.length)];
        
        for (let j = 0; j < 15; j++) {
            const letraElement = document.createElement('div');
            letraElement.className = 'letra';
            letraElement.textContent = letra;
            letraElement.style.animationDuration = `${3 + Math.random() * 3}s`;
            letraElement.style.animationDelay = `${Math.random() * 3}s`;
            columna.appendChild(letraElement);
        }
        cortina.appendChild(columna);
    }
    
    setTimeout(() => {
        cortina.classList.add('fade-out');
        setTimeout(() => cortina.style.display = 'none', 1500);
    }, duracionTotal);
}

// ========== ESTRELLAS DE FONDO ==========
function crearEstrellas() {
    const estrellasContainer = document.createElement('div');
    estrellasContainer.className = 'estrellas';
    document.body.appendChild(estrellasContainer);

    const cantidadEstrellas = isMobile ? 70 : 100;
    
    for (let i = 0; i < cantidadEstrellas; i++) {
        const estrella = document.createElement('div');
        estrella.className = 'estrella';
        estrella.style.width = `${Math.random() * 3 + 1}px`;
        estrella.style.height = estrella.style.width;
        estrella.style.left = `${Math.random() * 100}%`;
        estrella.style.top = `${Math.random() * 100}%`;
        estrella.style.animationDelay = `${Math.random() * 5}s`;
        estrellasContainer.appendChild(estrella);
    }
}

// ========== CONTROL DE MÚSICA Y LETRAS ==========
const audio = document.getElementById('audio');
const letraSincronizada = [
    { tiempo: 2.1, id: "linea-1" }, { tiempo: 8.9, id: "linea-2" },
    { tiempo: 16.9, id: "linea-3" }, { tiempo: 21.9, id: "linea-4" },
    { tiempo: 25.9, id: "linea-5" }, { tiempo: 29.8, id: "linea-6" },
    { tiempo: 50.9, id: "linea-7" }, { tiempo: 55.8, id: "linea-8" },
    { tiempo: 60.0, id: "linea-9" }, { tiempo: 63.0, id: "linea-10" },
    { tiempo: 68.0, id: "linea-11" }, { tiempo: 71.0, id: "linea-12" },
    { tiempo: 75.0, id: "linea-13" }, { tiempo: 79.0, id: "linea-14" },
    { tiempo: 82.2, id: "linea-15" }, { tiempo: 91.0, id: "linea-16" },
    { tiempo: 100.5, id: "linea-17" }, { tiempo: 103.0, id: "linea-18" },
    { tiempo: 109.0, id: "linea-19" }, { tiempo: 112.0, id: "linea-20" },
    { tiempo: 134.0, id: "linea-21" }
];
let lineaActual = -1;

document.getElementById('albumCover').addEventListener('click', function(e) {
    e.stopPropagation();
    
    if (audio.paused) {
        audio.play().catch(e => {
            alert("Haz clic primero en cualquier parte de la página para permitir audio");
        });
    } else {
        audio.pause();
    }
});

audio.addEventListener('timeupdate', () => {
    const tiempoActual = audio.currentTime;
    let nuevaLinea = -1;

    for (let i = 0; i < letraSincronizada.length; i++) {
        if (tiempoActual >= letraSincronizada[i].tiempo) {
            nuevaLinea = i;
        } else {
            break;
        }
    }

    if (nuevaLinea !== lineaActual) {
        document.querySelectorAll('#letras-container p').forEach(p => {
            p.classList.remove('activa');
        });

        if (nuevaLinea >= 0) {
            const lineaElemento = document.getElementById(letraSincronizada[nuevaLinea].id);
            if (lineaElemento) {
                lineaElemento.classList.add('activa');
                // Scroll suave solo si no es móvil para mejor performance
                if (!isMobile) {
                    lineaElemento.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                    lineaElemento.scrollIntoView({ block: 'center' });
                }
            }
        }
        lineaActual = nuevaLinea;
    }
});

audio.addEventListener('ended', () => {
    lineaActual = -1;
    document.querySelectorAll('#letras-container p').forEach(p => {
        p.classList.remove('activa');
    });
});

// ========== TEXTO CON EFECTO MÁQUINA DE ESCRIBIR ==========
const fullText = [
    "Hoy no es un día más... hoy hace 19 años llegaste a este mundo, lo cual fue lo mejor ya que nos cruzamos en el camino💖",
    "Quiero que sepas algo con todo el amor que cabe en estas palabras....",
    "Gracias....",
    "Gracias por ser tú, con esa forma tan hermosa de ser, llena de tranquilidad",
    "Gracias por cada momento en que, sin decir nada, hiciste que el mundo se sintiera más seguro.",
    "Gracias por existir con esa autenticidad que no se parece a nadie más... ya que dudo que exista alguien como tu",
    "No necesitas cambiar ni fingir nada. Eres suficiente, exactamente como eres. Y si alguna vez llegaras a dudar de eso, aquí estaré para recordártelo, no importa cuando sea",
    "Que este año te regale lo mejor que tenga, paz en el alma y momentos que te hagan sentir vivo. Y si en el camino necesitas una mano, un silencio compartido o un 'te entiendo' sin explicaciones... cuenta conmigo.",
    "Porque el amor no es solo decirlo, es elegirlo todos los días, incluso en tus formas más calladas.",
    "Feliz cumpleaños, amorcito. Que hoy y siempre sientas lo increíble que es ser tú."
];

const signatureText = "Te Amooo";

let messageElement = document.getElementById('message');
let signatureElement = document.getElementById('signature');
let currentLine = 0;
let currentChar = 0;

function typeWriter() {
    if (currentLine < fullText.length) {
        if (currentChar < fullText[currentLine].length) {
            messageElement.innerHTML += fullText[currentLine].charAt(currentChar);
            currentChar++;
            setTimeout(typeWriter, typingSpeed);
        } else {
            messageElement.innerHTML += '<br><br>';
            currentLine++;
            currentChar = 0;
            setTimeout(typeWriter, lineDelay);
        }
    } else {
        typeSignature();
    }
}

function typeSignature() {
    let i = 0;
    function type() {
        if (i < signatureText.length) {
            signatureElement.innerHTML += signatureText.charAt(i);
            i++;
            setTimeout(type, typingSpeed);
        } else {
            document.querySelector('.cursor').style.display = 'none';
            createHearts();
        }
    }
    type();
}

function createHearts() {
    const heartsContainer = document.getElementById('hearts');
    const cantidadCorazones = isMobile ? 15 : 20;
    
    for (let i = 0; i < cantidadCorazones; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = '❤';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 15 + 10) + 'px';
            heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
            heartsContainer.appendChild(heart);
            
            setTimeout(() => heart.remove(), 6000);
        }, i * 300);
    }
}

// ========== INICIALIZACIÓN ==========
window.addEventListener('DOMContentLoaded', () => {
    // Permitir audio al tocar cualquier parte en móviles
    document.body.addEventListener('click', () => {
        audio.volume = 0.3;
    }, { once: true });
    
    configurarCortina();
    crearEstrellas();
    setTimeout(typeWriter, 1000);
});

// Ocultar mensaje de orientación cuando está en horizontal
window.addEventListener('orientationchange', () => {
    const orientationMessage = document.querySelector('.orientation-message');
    if (window.matchMedia("(orientation: landscape)").matches) {
        orientationMessage.style.display = 'none';
    } else {
        orientationMessage.style.display = 'block';
    }
});