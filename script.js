// ==========================================
// CONFIGURACIÓN DE FRASES EXCLUSIVAS PARA MAMÁ
// ==========================================
const NOTAS_PARA_MAMA = [
    "Gracias por demostrarme que todo se hace con amor.",
    "Gracias por hacerme fuerte.",
    "Gracias por brindarme apoyo y no dejarme solo.",
    "Gracias por enseñarme a creer en mí.",
    "Gracias por enseñarme que, a pesar de que los demás no me den, yo siempre debo dar.",
    "Gracias por enseñarme sobre la nobleza.",
    "Me demostraste lo que es la verdadera fortaleza.",
    "Me enseñaste a valorar lo que tengo.",
    "Gracias por confiar en mí y en mis decisiones.",
    "Gracias por enseñarme sobre el mundo y sus cosas malas.",
    "Gracias por darme fortaleza en los momentos difíciles.",
    "Te mereces todo lo mejor del mundo, y sé que algún día te lo voy a brindar.",
    "Dios me bendijo con mi madre.",
    "Dios me mandó el mayor tesoro: la mejor mamá.",
    "Me enseñaste que si me caigo, me levanto cuatro veces.",
    "Me enseñaste que un ganador solo es un perdedor que lo intentó de nuevo.",
    "Gracias por ser la mejor mamá."
];


const FRASES_ESTRELLAS = [
    "Pedí un deseo al cielo y el universo me dio a la mejor mamá. ✨",
    "Tu amor es como una estrella guía que nunca deja de brillar. 🌌",
    "Gracias por iluminar mis pasos incluso en las noches oscuras.",
    "Eres la estrella más hermosa de todo mi firmamento.",
    "Cada estrella del cielo representa un agradecimiento que tengo para ti.",
    "Tu luz interior es única y llena todo a tu alrededor."
];

let notasDisponibles = [...NOTAS_PARA_MAMA];
let audioIniciado = false;

// ELEMENTOS PRINCIPALES
window.addEventListener('DOMContentLoaded', () => {
    const loaderScreen = document.getElementById('loader-screen');
    const envelopeContainer = document.getElementById('envelope-container');
    const openEnvelopeBtn = document.getElementById('open-envelope-btn');
    const mainContent = document.getElementById('main-content');
    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');

    generarParticulasFondo();
    generarEstrellasCielo();

    // Remover Pantalla de Carga
    setTimeout(() => {
        if (loaderScreen) {
            loaderScreen.style.opacity = '0';
            setTimeout(() => loaderScreen.remove(), 800);
        }
    }, 2500);

    // CONTROLADOR DE AUDIO
    function inicializarAudio() {
        if (!audioIniciado && bgMusic) {
            bgMusic.play().then(() => {
                if (musicToggle) musicToggle.textContent = '⏸';
                audioIniciado = true;
            }).catch(() => console.log("Se requiere clic para activar música."));
        }
    }

    if (musicToggle) {
        musicToggle.addEventListener('click', () => {
            if (bgMusic) {
                if (bgMusic.paused) {
                    bgMusic.play(); musicToggle.textContent = '⏸';
                } else {
                    bgMusic.pause(); musicToggle.textContent = '▶';
                }
            }
        });
    }

    // APERTURA DEL SOBRE (Corregido con validación segura)
    if (openEnvelopeBtn) {
        openEnvelopeBtn.addEventListener('click', () => {
            inicializarAudio();
            if (envelopeContainer) envelopeContainer.classList.add('open');
            openEnvelopeBtn.style.opacity = '0';
            
            setTimeout(() => {
                openEnvelopeBtn.remove();
                typeWriterEffect("typewriter-text-1", "Mamá, este es un pequeño espacio diseñado solo para ti. Desliza con calma... 🌸", 50, () => {
                    if (mainContent) mainContent.classList.remove('hidden');
                    inicializarIntersectionObserver();
                });
            }, 1000);
        });
    }
});

// EFECTO PARALLAX Y SCROLL TO TOP
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const parallaxBg = document.getElementById('parallax-bg');
    if (parallaxBg) parallaxBg.style.transform = `translateY(${scrolled * 0.15}px)`;
    
    const scrollTopBtn = document.getElementById('scroll-to-top');
    if (scrollTopBtn) {
        if (scrolled > 500) {
            scrollTopBtn.classList.remove('scroll-top-hidden');
        } else {
            scrollTopBtn.classList.add('scroll-top-hidden');
        }
    }
});

const scrollToTopBtn = document.getElementById('scroll-to-top');
if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// EFECTO MÁQUINA DE ESCRIBIR
function typeWriterEffect(elementId, text, speed = 50, callback = null) {
    const element = document.getElementById(elementId);
    if (!element) {
        if (callback) callback();
        return;
    }
    let i = 0; element.innerHTML = "";
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i); i++;
            setTimeout(type, speed);
        } else {
            element.classList.remove('typewriter');
            if (callback) callback();
        }
    }
    type();
}

// INTERSECTION OBSERVER FOR REVEALS
function inicializarIntersectionObserver() {
    const elementsToReveal = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (entry.target.id === 'final-paper' && !entry.target.classList.contains('typed')) {
                    entry.target.classList.add('typed');
                    iniciarCartaFinal();
                }
            }
        });
    }, { threshold: 0.15 });
    elementsToReveal.forEach(el => observer.observe(el));
}

function iniciarCartaFinal() {
    const textoFinal = "Gracias por acompañarme hasta el final, mamá.\nSolo quería recordarte una vez más...\nQue eres la madre más increíble del universo entero.\nNunca olvides cuánto te valoro y te amo.\nCon todo mi corazón.\n Juan💜";
    typeWriterEffect("typewriter-text-2", textoFinal, 60, () => {
        lanzarLluviaFloresYConfetti();
        const retryBtn = document.getElementById('retry-btn');
        if (retryBtn) retryBtn.classList.remove('hidden');
    });
}

const retryBtn = document.getElementById('retry-btn');
if (retryBtn) {
    retryBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// PARTICULAS DE FONDO (Validación añadida)
function generarParticulasFondo() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    const simbolos = ['🦋', '🌸', '✨', '🌼', '▫️'];
    
    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.fontSize = `${Math.random() * (22 - 12) + 12}px`;
        particle.style.animationDelay = `${Math.random() * 12}s`;
        particle.style.animationDuration = `${Math.random() * (16 - 9) + 9}s`;
        container.appendChild(particle);
    }
}

// LIGHTBOX GALERÍA
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

document.querySelectorAll('.lightbox-trigger').forEach(img => {
    img.addEventListener('click', () => {
        if (lightbox && lightboxImg) {
            lightbox.style.display = 'flex'; lightboxImg.src = img.src;
        }
    });
});
if (lightboxClose) lightboxClose.addEventListener('click', () => lightbox.style.display = 'none');
if (lightbox) {
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.style.display = 'none'; });
}

// FRASCO DE NOTAS
const drawReasonBtn = document.getElementById('draw-reason-btn');
const jarReasonText = document.getElementById('jar-reason-text');

if (drawReasonBtn) {
    drawReasonBtn.addEventListener('click', () => {
        if (notasDisponibles.length === 0) { notasDisponibles = [...NOTAS_PARA_MAMA]; }
        const randomIndex = Math.floor(Math.random() * notasDisponibles.length);
        const seleccionada = notasDisponibles.splice(randomIndex, 1)[0];
        
        if (jarReasonText) {
            jarReasonText.style.opacity = '0';
            setTimeout(() => {
                jarReasonText.textContent = seleccionada; jarReasonText.style.opacity = '1';
            }, 300);
        }
    });
}

// BOTONES DE SECRETOS Y MODALES
const secretBtn = document.getElementById('secret-btn');
if (secretBtn) {
    secretBtn.addEventListener('click', () => {
        mostrarModalGeneral("¡Eres y siempre serás mi persona favorita en el mundo entero! ❤️");
    });
}

const secretModal = document.getElementById('secret-modal');
const modalText = document.getElementById('modal-text');

document.querySelectorAll('.hidden-word-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
        mostrarModalGeneral(trigger.getAttribute('data-msg'));
    });
});

function mostrarModalGeneral(texto) {
    if (modalText && secretModal) {
        modalText.textContent = texto; secretModal.style.display = 'flex';
    }
}
const modalCloseBtn = document.getElementById('modal-close-btn');
if (modalCloseBtn) modalCloseBtn.addEventListener('click', () => secretModal.style.display = 'none');
if (secretModal) {
    secretModal.addEventListener('click', (e) => { if (e.target === secretModal) secretModal.style.display = 'none'; });
}

// EFECTO LLUVIA (CANVAS CONFETTI)
const loveRainBtn = document.getElementById('love-rain-btn');
if (loveRainBtn) loveRainBtn.addEventListener('click', lanzarLluviaFloresYConfetti);

function lanzarLluviaFloresYConfetti() {
    const duracion = 6 * 1000; const finalizacion = Date.now() + duracion;
    (function frame() {
        confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#a38bb9', '#e2d4e7', '#fff'] });
        confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#a38bb9', '#e2d4e7', '#fff'] });
        if (Date.now() < finalizacion) { requestAnimationFrame(frame); }
    }());
}

// VALES DE REGALOS
document.querySelectorAll('.gift-box').forEach(box => {
    box.addEventListener('click', () => {
        if (!box.classList.contains('opened')) {
            box.classList.add('opened');
            setTimeout(() => {
                box.innerHTML = `<span style="font-size:1.05rem; padding: 12px; font-weight:600; text-align:center; color: var(--color-soft-pink);">${box.getAttribute('data-gift')}</span>`;
            }, 600);
        }
    });
});

// CIELO DE ESTRELLAS (Corregido de forma segura)
function generarEstrellasCielo() {
    const container = document.getElementById('sky-container');
    if (!container) return;
    
    for (let i = 0; i < 35; i++) {
        const star = document.createElement('div');
        star.className = 'star'; 
        star.style.left = `${Math.random() * 95}%`; 
        star.style.top = `${Math.random() * 85}%`;
        
        star.addEventListener('click', () => {
            const display = document.getElementById('sky-phrase');
            if (display) {
                display.style.opacity = '0';
                setTimeout(() => {
                    display.textContent = FRASES_ESTRELLAS[Math.floor(Math.random() * FRASES_ESTRELLAS.length)];
                    display.style.opacity = '1';
                }, 300);
            }
        });
        container.appendChild(star);
    }
}

// RASTRO MÁGICO DEL MOUSE
window.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.90) {
        const trail = document.createElement('span');
        trail.textContent = Math.random() > 0.5 ? '✨' : '🌸';
        trail.style.position = 'fixed'; trail.style.left = `${e.clientX}px`; trail.style.top = `${e.clientY}px`;
        trail.style.pointerEvents = 'none'; trail.style.fontSize = '12px'; trail.style.zIndex = '9998';
        trail.style.transition = 'transform 1s ease, opacity 1s ease';
        document.body.appendChild(trail);
        setTimeout(() => {
            trail.style.transform = 'translateY(15px) scale(0)'; trail.style.opacity = '0';
            setTimeout(() => trail.remove(), 1000);
        }, 100);
    }
});