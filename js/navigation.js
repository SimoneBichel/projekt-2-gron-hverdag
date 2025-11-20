const bars = document.querySelector("#bars");

const openNav = () => {
    document.querySelector("header > nav").classList.toggle("show");
    document.querySelector("#bars i").classList.toggle("fa-bars");
    document.querySelector("#bars i").classList.toggle("fa-xmark");
}

bars.addEventListener("click", openNav);


//---Læs op funktion---//
const btn = document.getElementById("readBtn");

let utterance;
let isReading = false; // Om oplæsning er igang
let isPaused = false;  // Om oplæsning er pauset

btn.addEventListener("click", () => {
    const text = document.body.innerText; // Hele sidens tekst

    // Hvis oplæsning IKKE er startet → start
    if (!isReading) {
        window.speechSynthesis.cancel(); // Stop evt. tidligere oplæsning

        utterance = new SpeechSynthesisUtterance(text);

        // Dansk stemme hvis tilgængelig
        const voices = window.speechSynthesis.getVoices();
        const danishVoice = voices.find(v => v.lang.includes("da"));
        if (danishVoice) utterance.voice = danishVoice;

        window.speechSynthesis.speak(utterance);

        isReading = true;
        isPaused = false;
        btn.textContent = "Pause oplæsning";

        // Når oplæsning slutter naturligt
        utterance.onend = () => {
            isReading = false;
            isPaused = false;
            btn.textContent = "Start oplæsning";
        };

        return;
    }

    // Hvis oplæsning er igang og ikke pauset → pause
    if (isReading && !isPaused) {
        window.speechSynthesis.pause();
        isPaused = true;
        btn.textContent = "Genoptag oplæsning";
        return;
    }

    // Hvis oplæsning er pauset → genoptag
    if (isReading && isPaused) {
        window.speechSynthesis.resume();
        isPaused = false;
        btn.textContent = "Pause oplæsning";
        return;
    }
});
