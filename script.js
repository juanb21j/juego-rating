document.addEventListener('DOMContentLoaded', () => {
    const buttonsContainer = document.getElementById('buttons');
    const question = document.getElementById('question');
    const resultDiv = document.getElementById('result');

    // Generar botones del 1 al 10
    for (let i = 1; i <= 10; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.classList.add('btn');
        
        if (i === 10) {
            btn.classList.add('btn-10');
            btn.addEventListener('click', handleTenClick);
        } else {
            // Lógica para escapar del cursor (Desktop)
            btn.addEventListener('mouseover', (e) => dodgeButton(e.target));
            // Lógica para intentar dar clic y que tiemble o escape
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                btn.classList.add('shake');
                setTimeout(() => btn.classList.remove('shake'), 400);
                dodgeButton(e.target);
            });
            // Lógica para escapar al tocar (Mobile)
            btn.addEventListener('touchstart', (e) => {
                e.preventDefault(); 
                btn.classList.add('shake');
                setTimeout(() => btn.classList.remove('shake'), 400);
                dodgeButton(e.target);
            }, {passive: false});
        }
        
        buttonsContainer.appendChild(btn);
    }

    function dodgeButton(btn) {
        // Si no está flotando libremente, sacarlo del flujo normal
        if (!btn.classList.contains('dodging')) {
            const rect = btn.getBoundingClientRect();
            // Mantener su posición actual antes de hacerlo 'fixed' para que no salte de repente
            btn.style.left = rect.left + 'px';
            btn.style.top = rect.top + 'px';
            btn.classList.add('dodging');
            // Lo movemos al body para que pueda moverse por toda la pantalla sin restricciones
            document.body.appendChild(btn); 
        }

        // Calcular los límites de la pantalla
        const maxX = window.innerWidth - btn.offsetWidth - 20; // 20px de margen
        const maxY = window.innerHeight - btn.offsetHeight - 20; // 20px de margen

        // Generar coordenadas aleatorias
        const randomX = Math.max(20, Math.floor(Math.random() * maxX));
        const randomY = Math.max(20, Math.floor(Math.random() * maxY));

        // Aplicar nuevas coordenadas
        btn.style.left = randomX + 'px';
        btn.style.top = randomY + 'px';
        
        // Rotación aleatoria juguetona
        const randomRot = Math.floor(Math.random() * 40) - 20;
        btn.style.transform = `rotate(${randomRot}deg) scale(1.1)`;
        
        // Volver al tamaño original después del movimiento
        setTimeout(() => {
            btn.style.transform = `rotate(${randomRot}deg) scale(1)`;
        }, 350);
    }

    function handleTenClick() {
        // Ocultar la pregunta y el contenedor de botones original
        question.classList.add('hidden');
        buttonsContainer.classList.add('hidden');
        
        // Ocultar cualquier botón que haya escapado al body
        const dodgedButtons = document.querySelectorAll('.dodging');
        dodgedButtons.forEach(b => {
            b.style.display = 'none';
        });

        // Ocultar el mismo botón 10
        const btn10 = document.querySelector('.btn-10');
        if (btn10) btn10.style.display = 'none';

        // Mostrar el mensaje final
        resultDiv.classList.remove('hidden');

        // Lanzar el confeti
        fireConfetti();
    }

    function fireConfetti() {
        const duration = 3000;
        const end = Date.now() + duration;

        (function frame() {
            // Confeti desde la izquierda
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff4d6d', '#ffb3c1', '#ffffff', '#c9184a']
            });
            // Confeti desde la derecha
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff4d6d', '#ffb3c1', '#ffffff', '#c9184a']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }
});
