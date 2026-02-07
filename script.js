const container = document.querySelector('.container');
const question = document.querySelector('#question');
const mainImage = document.querySelector('#mainImage');
const yesBtn = document.querySelector('.yes-btn');
const noBtn = document.querySelector('.no-btn');
const successContainer = document.querySelector('.success-container');

// State
let noClickCount = 0;
const noImages = ['assets/no1.jpg', 'assets/no2.jpg', 'assets/wait.jpg']; // Cycle through these
const noTexts = [
    "Please reconsider your decision -.- :)",
    "Are you really sure?? select again!",
    "think again (ik you can't but try swalpaa)",
    "Last chance!",
    "You're breaking my heart ;(",
    "I'm gonna cry...",
];

noBtn.addEventListener('click', () => {
    noClickCount++;

    // 1. Change Image (Cycle through reaction images)
    // Use modulo to cycle if count exceeds array length
    const imageIndex = (noClickCount - 1) % noImages.length;
    mainImage.src = noImages[imageIndex];

    // 2. Change Text
    const textIndex = Math.min(noClickCount - 1, noTexts.length - 1);
    question.textContent = noTexts[textIndex];

    // 3. Logic: Allow 4 "No" clicks, then force "Yes"
    if (noClickCount >= 4) {
        // Final Step: Boss Level "Yes" Button
        yesBtn.textContent = "YESS!! (no option now, WHAT YOU CAN DO 😘)";
        yesBtn.style.position = 'fixed';
        yesBtn.style.top = '0';
        yesBtn.style.left = '0';
        yesBtn.style.width = '100vw';
        yesBtn.style.height = '100vh';
        yesBtn.style.fontSize = '3rem'; // Big but fits mobile
        yesBtn.style.zIndex = '1000';
        yesBtn.style.display = 'flex';
        yesBtn.style.justifyContent = 'center';
        yesBtn.style.alignItems = 'center';

        noBtn.style.display = 'none';
        question.textContent = "Okay, now you HAVE to say Yes! 😉";
        mainImage.src = "assets/wait.jpg";
    } else {
        // Normal Steps: Grow Yes aggressively, Gentle shrink No
        const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
        yesBtn.style.fontSize = `${currentSize * 1.6}px`;

        const currentNoSize = parseFloat(window.getComputedStyle(noBtn).fontSize);
        noBtn.style.fontSize = `${currentNoSize * 0.90}px`; // Gentle shrink
    }
});

yesBtn.addEventListener('click', () => {
    container.classList.add('hidden');
    successContainer.classList.remove('hidden');

    // Special message if she clicks Yes immediately without seeing the cute No reactions
    if (noClickCount === 0) {
        // Check if message already exists to avoid duplicates if re-clicked (unlikely but safe)
        if (!document.querySelector('.hint-message')) {
            const hintMessage = document.createElement('p');
            hintMessage.className = 'hint-message'; // for easy selection
            hintMessage.textContent = "(IK maa you can't tell no, but please try selecting no XD it is cuteeee)";
            hintMessage.style.fontSize = "1.5rem"; // Make it visible
            hintMessage.style.marginTop = "20px";
            hintMessage.style.color = "#ff4d6d";
            hintMessage.style.fontStyle = "italic";
            hintMessage.style.fontWeight = "bold";
            successContainer.appendChild(hintMessage);
        }
    }
});
