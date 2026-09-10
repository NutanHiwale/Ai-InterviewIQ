import { toast } from "react-toastify";

function textToSpeech(text, setIsAiSpeaking) {
    if (!text) {
        toast("Text not provided to speak");
        return;
    }

    const speechSynthesis = window.speechSynthesis;

    if (!speechSynthesis) {
        toast("Browser does not support speech");
        return;
    }

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.onstart = () => {
        setIsAiSpeaking(true);
    };

    utterance.onend = () => {
        setIsAiSpeaking(false);
    };

    utterance.onerror = () => {
        setIsAiSpeaking(false);
    };

    speechSynthesis.speak(utterance);
}


// =============================
// SPEECH TO TEXT
// =============================

let recognition = null;
let isListening = false;

function startListning(onTranscript) {
    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        toast("Your browser doesn't support speech recognition");
        return;
    }

    // Stop previous recognition if already running
    if (recognition) {
        try {
            recognition.stop();
        } catch (err) {
            console.log(err);
        }
    }

    recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    isListening = true;

    recognition.onresult = (event) => {
        let transcript = "";

        for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }

        onTranscript(transcript);
    };

    recognition.onerror = (event) => {
        console.log("Speech recognition error:", event.error);

        // These errors can happen temporarily.
        // We don't want to immediately stop the interview.
        if (
            event.error === "no-speech" ||
            event.error === "network" ||
            event.error === "aborted"
        ) {
            return;
        }

        if (event.error === "not-allowed") {
            isListening = false;
            toast("Please allow microphone permission");
        }
    };

    recognition.onend = () => {
        console.log("Speech recognition ended");

        // Browser sometimes stops recognition automatically.
        // Restart it if the user is still answering.
        if (isListening) {
            setTimeout(() => {
                try {
                    recognition.start();
                    console.log("Speech recognition restarted");
                } catch (err) {
                    console.log("Could not restart recognition");
                }
            }, 300);
        }
    };

    try {
        recognition.start();
        console.log("Speech recognition started");
    } catch (err) {
        console.log("Could not start recognition:", err);
    }
}


function stopListening() {
    isListening = false;

    if (recognition) {
        try {
            recognition.stop();
        } catch (err) {
            console.log(err);
        }
    }
}

export {
    textToSpeech,
    startListning,
    stopListening
};