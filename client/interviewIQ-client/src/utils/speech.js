import { toast } from "react-toastify";

function textToSpeech(text,setIsAiSpeaking){
    if(!text) return toast("Text not provided to speak");

    const speechSyntehsis = window.speechSynthesis;

    if(!speechSyntehsis){
        toast("Browser not supporting speech, Please enable speaker from browser");
        return;
    }

    //if any text is being spoken currently cancle it and start an new speech
    speechSyntehsis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.onstart = ()=>{
        setIsAiSpeaking(true);
    }

    utterance.onend = ()=>{
        setIsAiSpeaking(false);
    }
    console.log(utterance,'utterence');

    speechSyntehsis.speak(utterance);

}

let recognition = null;
function startListning(onTranscript){
    //chec if browser supports speech recognition
    const speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if(!speechRecognition){
        toast("Your browser doesn't support speech");
        return;
    }
    
    //create a new instance for speech recognition
    recognition = new speechRecognition();
    
    recognition.lang = "en-US";

    recognition.continuous = true

    recognition.interimResults = true;

    //Execute whenever spoe
    recognition.onresult = (data)=>{
        console.log(data,'data from rocognition')
        // console.log(data,'data from on result event');
        let transcript = "";

        for(let i=0; i< data.results.length; i++){
            transcript += data.results[i][0].transcript;
        }

        onTranscript(transcript);
        console.log(transcript,'spoken text');

        
    }
    console.log(recognition,'recognition');

    //start listing
    recognition.start();
}

function stopListening(){
    if(recognition){
        recognition.stop();
    }
}
export {textToSpeech,startListning,stopListening}