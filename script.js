const ChatBox = document.getElementById("ChatBox");
const FristInfo = document.getElementById("FristInfo");
const outputText = document.getElementById("OutputText");
const ChatForm = document.getElementById("ChatForm");
const query = document.getElementById("InputQuery");
const SubmitBtn = document.getElementById("SubmitBtn");
const ClearBtn = document.getElementById("ClearBtn");
const Assistant = document.getElementById("Assistant");
let DataResponse = "";

//Change Icon When Typing
query.addEventListener("input", () => {
    if (query.value.trim()) {
        SubmitBtn.innerHTML = `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="6vw"
    height="6vw"
    fill="#ffff"
>
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
</svg>`;
    } else {
        SubmitBtn.innerHTML = ` <?xml version='1.0' encoding='utf-8'?>
<svg fill="#ffffff" height="6vw" width="6vw" version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" xmlns:xlink="http://www.w3.org/1999/xlink" enable-background="new 0 0 512 512">
  <g>
    <g>
      <path d="m439.5,236c0-11.3-9.1-20.4-20.4-20.4s-20.4,9.1-20.4,20.4c0,70-64,126.9-142.7,126.9-78.7,0-142.7-56.9-142.7-126.9 0-11.3-9.1-20.4-20.4-20.4s-20.4,9.1-20.4,20.4c0,86.2 71.5,157.4 163.1,166.7v57.5h-23.6c-11.3,0-20.4,9.1-20.4,20.4 0,11.3 9.1,20.4 20.4,20.4h88c11.3,0 20.4-9.1 20.4-20.4 0-11.3-9.1-20.4-20.4-20.4h-23.6v-57.5c91.6-9.3 163.1-80.5 163.1-166.7z"/>
      <path d="m256,323.5c51,0 92.3-41.3 92.3-92.3v-127.9c0-51-41.3-92.3-92.3-92.3s-92.3,41.3-92.3,92.3v127.9c0,51 41.3,92.3 92.3,92.3zm-52.3-220.2c0-28.8 23.5-52.3 52.3-52.3s52.3,23.5 52.3,52.3v127.9c0,28.8-23.5,52.3-52.3,52.3s-52.3-23.5-52.3-52.3v-127.9z"/>
    </g>
  </g>
</svg>`;
    }
});

//Logic of Chat To user
ChatForm.addEventListener("submit", e => {
    e.preventDefault();
    if (query.value.trim()) {
        FristInfo.style.display = "none";
        const InputData = query.value.trim().toLowerCase();
        if (InputData.includes("hi")) {
            DataResponse = "Hey there! Welcome! ☺️ How can I assist you today?";
        } else if (InputData.includes("open")) {
            const link = InputData.replace("open", "").trim();
            DataResponse = `Opening ${link}`;
            setTimeout(() => {
                window.open(`https://www.${link}.com/`, "_blank");
            }, 1500);
        } else if (InputData.includes("what is") && !InputData.includes("what is your name") && !InputData.includes("what is my name")) {
            DataResponse = "Finding Data From Google";
            setTimeout(() => {
                window.location = `https://www.google.com/search?q=${InputData}`;
            }, 3000);
        } else if (InputData.includes("go to my official website")) {
            DataResponse = "Going To Our Official Website";
            setTimeout(() => {
                window.open("https://codingbabu.site/", "_blank");
            }, 3000);
        } else if (InputData.includes("create qr")) {
            DataResponse = "Redirect To Our Website";
            setTimeout(() => {
                window.open("https://codingbabu.site/create/qr", "_blank");
            }, 2500);
        } else if (InputData.includes("search image")) {
            DataResponse = "Redirect To Our Website";
            setTimeout(() => {
                window.open("https://codingbabu.site/search/image", "_blank");
            }, 2500);
        } else if (InputData.includes("your name")) {
            DataResponse = "My Name is Manoj , I Am Here To Help You ☺️ .";
        } else if (InputData.includes("can you")) {
            DataResponse = "Sorry I Can't , I Am Not Like Gemini  Or Powerful To Do That ☺️ .";
        } else if (InputData.includes("about me")) {
            DataResponse =
                "Welcome to [Coding Babu]! Our chatbot is designed to provide instant assistance and engage in meaningful conversations. Whether you need answers to common questions, guidance on specific topics, or just a fun chat, our bot is here to help.";
        } else if (
            InputData.includes("who are you") ||
            InputData.includes("yourself")
        ) {
            DataResponse =
                " I Am Your Personal Assistant , Created By [Manoj Patra]. I Am Here To Assist You ☺️ .";
        } else if (InputData.includes("time")) {
            DataResponse = `The current time is ${new Date().toLocaleTimeString()} .`;
        } else {
            DataResponse =
                "Sorry I Am a Simple Program , I Am Not So Powerful To Do The All things .";
        }
        BotChat(DataResponse);
        query.value = "";
        query.focus();
    }
});

//append bot text and user text

SubmitBtn.addEventListener("click", () => {
    if (query.value.trim()) {
        SubmitBtn.classList.remove("ForVoice");
        outputText.classList.remove("visible");

        var UserChat = document.createElement("p");
        UserChat.classList.add("user");
        UserChat.textContent = query.value.trim();
        ChatBox.appendChild(UserChat);
    }
});

//typing effect For user
function BotChat(DataResponse) {
    const text = DataResponse;
    const textArray = text.split(""); // Split string into array of characters
    const BotChats = document.createElement("p");
    BotChats.classList.add("bot");
    ChatBox.appendChild(BotChats);
    let index = 0;

    function typeEffect() {
        if (index < textArray.length) {
            SubmitBtn.innerHTML = `<svg width="20px" height="20px" xmlns="http://www.w3.org/2000/svg">
  <rect width="20px" height="20px" fill="white" />
</svg>`;
            BotChats.innerHTML += textArray[index];
            index++;
            const myTimeout = setTimeout(typeEffect, 100); // Adjust speed here (milliseconds)
            //for scroll
            ChatBox.scrollTop = ChatBox.scrollHeight;
            SubmitBtn.addEventListener("click", () => {
                SubmitBtn.innerHTML = `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="6vw"
    height="6vw"
    fill="#ffff"
>
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
</svg>`;
                clearTimeout(myTimeout);
            });
        } else if ((index = textArray.length)) {
            SubmitBtn.innerHTML = `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="6vw"
    height="6vw"
    fill="#ffff"
>
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
</svg>`;
        }
    }
    setTimeout(typeEffect, 100);
    //typeEffect();
}

const btn = document.querySelectorAll(".btn");
btn.forEach(e => {
    e.addEventListener("click", () => {
        query.focus();
        query.value = e.innerText;
        // FristInfo.style.display = "none";
        SubmitBtn.innerHTML = `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="6vw"
    height="6vw"
    fill="#ffff"
>
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
</svg>`;
    });
});

SubmitBtn.addEventListener("click", () => {
    if (SubmitBtn.classList.contains("ForVoice")) {
        outputText.classList.add("visible");
    } else {
        outputText.classList.remove("visible");
    }
});