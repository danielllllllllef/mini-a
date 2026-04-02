function verMensaje() {
    document.getElementById("musica").play();
    document.querySelector('.contenido').style.opacity = "0";
    setTimeout(() => {
        document.querySelector('.contenido').style.display = "none";
        document.querySelector('.mensaje-final').style.display = "block";
    }, 1000);
}

function mostrarNovia() {
    // Desvanecer el contenido actual
    document.querySelector('.mensaje-final').style.opacity = "0";
    setTimeout(() => {
        document.querySelector('.mensaje-final').style.display = "none";
        // Mostrar la pantalla de novia
        document.querySelector('.pantalla-novia').classList.add('activa');
    }, 500);
}

// Función para generar corazones con emojis ❤️‍🩹 y 🩷
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    // Seleccionar aleatoriamente entre ❤️‍🩹 y 🩷
    const heartTypes = ["❤️‍🩹", "🩷"];
    heart.innerText = heartTypes[Math.floor(Math.random() * heartTypes.length)];

    // Posición aleatoria en la pantalla
    heart.style.left = Math.random() * 100 + "vw";
    
    // Tamaño aleatorio para los corazones
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    
    // Velocidad aleatoria de subida
    heart.style.animationDuration = Math.random() * 5 + 5 + "s";

    document.getElementById("balloons-container").appendChild(heart);

    // Eliminar el corazón después de la animación
    setTimeout(() => {
        heart.remove();
    }, 10000);
}

// Generar corazones cada 800ms
setInterval(createHeart, 800);
