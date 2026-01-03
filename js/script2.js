// Pexels API Key
const PEXELS_API_KEY =
    "7E3uTXAlCZlVJBT5DvrZzN5lkDahdOmjWUrvPp03713SlVWkxrffUGED"; // Replace with your Pexels API key

// Check if Web Speech API is supported
if (!("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
    alert("Sorry, your browser does not support speech recognition.");
}

// Initialize Speech Recognition
const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.lang = "en-US"; // Set language
recognition.interimResults = false; // Get final results only
recognition.maxAlternatives = 1;

// Speech synthesis function
function speak(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "hi-IN";
    speech.pitch = 1;
    speech.rate = 1;
    window.speechSynthesis.speak(speech);
}
// Fetch images from Pexels API
async function fetchImages(query) {
    const response = await fetch(
        `https://api.pexels.com/v1/search?query=${query}&per_page=10`,
        {
            headers: {
                Authorization: PEXELS_API_KEY
            }
        }
    );

    if (response.ok) {
        const data = await response.json();
        displayImages(data.photos);
    } else {
        Assistant.textContent = "Error fetching images from Pexels.";
    }
}

// Display fetched images
function displayImages(photos) {
    imageGallery.innerHTML = "";
    photos.forEach(photo => {
        const img = document.createElement("img");
        img.src = photo.src.medium;
        img.alt = photo.alt;
        imageGallery.appendChild(img);
    });
}

// Start recognition on button click
SubmitBtn.addEventListener("click", () => {
    if (!query.value.trim()) {
        if (SubmitBtn.classList.contains("ForVoice")) {
            recognition.start();
            Assistant.textContent = "Listening...";
        }
    }
});

// Handle recognition result
recognition.addEventListener("result", event => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    Assistant.textContent = `You said: "${transcript}"`;

    if (transcript.includes("show me")) {
        const query = transcript.replace("show me", "").trim();
        speak(`Fetching images for ${query}`);
        fetchImages(query);
    } else if (
        transcript.includes("search")) {
        const goTo = transcript.replace("search", "").trim();
        speak(`searching ${goTo}`);
        window.location = `https://www.google.com/search?q=${goTo}`;
    } else if (transcript.includes("download")) {
        const appInput = transcript.replace("download", "").trim();
        const playStoreUrl = `https://play.google.com/store/search?q=${appInput}`;
        window.open(playStoreUrl, "_blank");
    } else if (transcript.includes("open")) {
        const openUrl = transcript.replace("open", "").trim();
        speak(`opening ${openUrl}`);
        window.location = `https://www.${openUrl}.com/`;
    } else {
        let response =
            "Sorry, I can't do This. You did not insert this logic in my system.";
        if (transcript.includes("hello")) {
            response = "Hello! How can I assist you today?";
        } else if (transcript.includes("your name")) {
            response =
                " Hi ,I am your personal assistant. I don't have any specific name , You can call me whatever you want.";
        } else if (transcript.includes("myself")) {
            response =
                "Your Name is Manoj, You are My Creator, You Make Me To Assist you  Smoothly.";
        } else if (transcript.includes("time")) {
            response = `The current time is ${new Date().toLocaleTimeString()}.`;
        } else if (transcript.includes("my site")) {
            response = "going to Your official website";
            window.open("https://patrababu.site/", "_blank");
        }
        speak(response);
    }
});

// Handle recognition errors
recognition.addEventListener("error", event => {
    Assistant.textContent = `Error :  ${event.error}\n(Only Working For Chrome)`;
});

// Stop recognition when speech ends
recognition.addEventListener("end", () => {
    Assistant.textContent += " (Stopped listening)";
});

ClearBtn.addEventListener("click", () => {
    outputText.classList.remove("visible");
    recognition.stop();
    speechSynthesis.cancel();
});
