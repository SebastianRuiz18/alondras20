document.addEventListener('DOMContentLoaded', () => {
    
    // 1. NUEVA LÓGICA DEL LOADER (SOBRE/TELÓN)
    // Espera 2 segundos para que vean el "SHHH" y luego abre el sobre
    setTimeout(() => {
        const envelopeLoader = document.getElementById('envelope-loader');
        // Agrega la clase .open que dispara la animación CSS de las cortinas
        envelopeLoader.classList.add('open');
        
        // Opcional: removerlo del DOM después de que se abra completo (1.5s después)
        setTimeout(() => {
            envelopeLoader.style.display = 'none';
            // Reactiva el scroll del body por si acaso
            document.body.style.overflow = 'auto';
        }, 1500);

    }, 2000); // Tiempo de espera inicial


    // 2. COUNTDOWN LOGIC (Igual que antes, con zona horaria PST)
    const partyDate = new Date("2025-12-28T19:30:00-08:00").getTime();

    const timer = setInterval(function() {
        const now = new Date().getTime();
        const distance = partyDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const d = days < 10 ? "0" + days : days;
        const h = hours < 10 ? "0" + hours : hours;
        const m = minutes < 10 ? "0" + minutes : minutes;
        const s = seconds < 10 ? "0" + seconds : seconds;

        const countdownElement = document.getElementById("countdown");
        if (countdownElement) {
            countdownElement.innerHTML = `${d}d ${h}h ${m}m ${s}s`;
        }

        if (distance < 0) {
            clearInterval(timer);
            if (countdownElement) countdownElement.innerHTML = "PARTY TIME!";
        }
    }, 1000);

    console.log("🤫 SHHH! It's a surprise.");
});