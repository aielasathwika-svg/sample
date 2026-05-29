// Typing Effect for About Me Section

const aboutText =
    "I am a passionate Computer Science student who enjoys building creative and useful web applications. I love learning new technologies and improving my problem-solving skills through real-time projects.";

let index = 0;

function typeEffect() {

    const aboutElement = document.querySelector(".about-text");

    if (index < aboutText.length) {

        aboutElement.innerHTML += aboutText.charAt(index);

        index++;

        setTimeout(typeEffect, 35);
    }
}

// Clear existing text before typing starts

document.querySelector(".about-text").innerHTML = "";

typeEffect();


// Skill Hover Animation

const skills = document.querySelectorAll(".skill-box");

skills.forEach(skill => {

    skill.addEventListener("mouseenter", () => {

        skill.style.transform = "scale(1.12) rotate(2deg)";
    });

    skill.addEventListener("mouseleave", () => {

        skill.style.transform = "scale(1)";
    });

});


// Page Fade In Animation

window.addEventListener("load", () => {

    document.body.style.opacity = "1";
});