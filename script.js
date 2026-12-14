
function showSurprise() {
    let message = document.getElementById("surprise-message");

    message.style.display = "block";

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Create extra hearts
    for (let i = 0; i < 20; i++) {
        createHeart();
    }
}

// Floating hearts
function createHeart() {
    let heart = document.createElement("div");

    heart.classList.add("heart");

    let hearts = ["💗", "💕", "💖", "💜", "🦋"];

    heart.innerHTML = hearts[
        Math.floor(Math.random() * hearts.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Continuously create hearts
setInterval(createHeart, 700);
