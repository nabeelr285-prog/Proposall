document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    const particleContainer = document.getElementById("particle-container");
    const noBtn = document.getElementById("no-btn");
    const yesBtn = document.getElementById("yes-btn");
    const mainInterface = document.getElementById("main-interface");
    const successInterface = document.getElementById("success-interface");
    const romanticAudio = document.getElementById("romantic-music");

    // --- 1. Preloader Timeout ---
    setTimeout(() => {
        preloader.style.opacity = "0";
        setTimeout(() => preloader.remove(), 800);
    }, 2200);

    // --- 2. Particle Engine ---
    const assetPool = ["❤️", "💖", "💝", "✨", "🌸", "💕"];
    
    function injectParticle(isCelebration = false) {
        const leaf = document.createElement("div");
        leaf.classList.add("particle");
        
        if (isCelebration) {
            leaf.style.animationName = "grandRain";
            leaf.style.animationDuration = (Math.random() * 2 + 1.5) + "s";
        } else {
            leaf.style.animationDuration = (Math.random() * 4 + 5) + "s";
        }

        leaf.innerText = assetPool[Math.floor(Math.random() * assetPool.length)];
        leaf.style.left = Math.random() * 100 + "vw";
        
        const internalScale = isCelebration ? (Math.random() * 25 + 18) : (Math.random() * 20 + 10);
        leaf.style.fontSize = internalScale + "px";
        leaf.style.zIndex = Math.floor(Math.random() * 3) + 2;
        
        particleContainer.appendChild(leaf);
        setTimeout(() => leaf.remove(), parseFloat(leaf.style.animationDuration) * 1000);
    }

    setInterval(() => injectParticle(false), 260);

    // --- 3. Live Love Clock (Days tracking bypassed for structural Infinity value) ---
    function updateLoveTimeline() {
        const currentMoment = new Date();
        
        // Dynamic live time displays directly mapped inside layout modules
        document.getElementById("hours").innerText = String(currentMoment.getHours()).padStart(2, '0');
        document.getElementById("minutes").innerText = String(currentMoment.getMinutes()).padStart(2, '0');
        document.getElementById("seconds").innerText = String(currentMoment.getSeconds()).padStart(2, '0');
    }
    setInterval(updateLoveTimeline, 1000);
    updateLoveTimeline();

    // --- 4. Interactive Touch/Cursor Trail Mechanics ---
    window.addEventListener("touchmove", (e) => {
        const currentTouch = e.touches[0];
        spawnTrailNode(currentTouch.clientX, currentTouch.clientY);
    });
    window.addEventListener("mousemove", (e) => {
        spawnTrailNode(e.clientX, e.clientY);
    });

    function spawnTrailNode(x, y) {
        if (Math.random() > 0.25) return; 
        const node = document.createElement("div");
        node.classList.add("trail-node");
        node.innerText = Math.random() > 0.5 ? "✨" : "❤️";
        node.style.left = x + "px";
        node.style.top = y + "px";
        document.body.appendChild(node);
        setTimeout(() => node.remove(), 800);
    }

    // --- 5. Improved Hyper-Evading "No" Button Engine ---
    const trollingPhrases = [
        "Nice Try 😜", "Nope 😂", "Not Today ❤️", 
        "You Can Only Choose Yes 😘", "Try Again 😆", 
        "Aww, Click YES Please Single! 🥺", "Impossible! 🚫"
    ];

    function runAwayFromCursor(event) {
        event.preventDefault(); 

        // Change position mechanics to fixed instantly upon activation trigger
        noBtn.style.position = "fixed";

        const perimeterGutter = 40;
        const widthLimit = window.innerWidth - noBtn.offsetWidth - perimeterGutter;
        const heightLimit = window.innerHeight - noBtn.offsetHeight - perimeterGutter;

        let coordinateX = Math.floor(Math.random() * widthLimit);
        let coordinateY = Math.floor(Math.random() * heightLimit);

        coordinateX = Math.max(perimeterGutter, Math.min(coordinateX, widthLimit));
        coordinateY = Math.max(perimeterGutter, Math.min(coordinateY, heightLimit));

        noBtn.style.left = coordinateX + "px";
        noBtn.style.top = coordinateY + "px";
        
        const scaleRandom = (Math.random() * 0.3 + 0.85).toFixed(2);
        const rotationRandom = Math.floor(Math.random() * 50) - 25; 
        noBtn.style.transform = `scale(${scaleRandom}) rotate(${rotationRandom}deg)`;

        noBtn.innerText = trollingPhrases[Math.floor(Math.random() * trollingPhrases.length)];

        spawnTrailNode(coordinateX + 20, coordinateY + 10);
    }

    // Capture every proximity/trigger vector setup perfectly
    ["mouseenter", "mouseover", "touchstart", "click"].forEach(evName => {
        noBtn.addEventListener(evName, runAwayFromCursor);
    });

    // --- 6. Celebration Activation ---
    yesBtn.addEventListener("click", () => {
        if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
        romanticAudio.play().catch(() => console.log("Audio awaiting driver allowance."));

        mainInterface.classList.add("hidden");
        
        setTimeout(() => {
            mainInterface.style.display = "none";
            successInterface.classList.remove("hidden");
            
            document.body.style.transition = "transform 6s ease-out";
            document.body.style.transform = "scale(1.04)";

            setInterval(() => {
                injectParticle(true);
            }, 50);
        }, 800);
    });
});