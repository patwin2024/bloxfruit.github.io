// Dot background animation
const container = document.querySelector('.dot-container');
for (let i = 0; i < 300; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot';
    dot.style.left = `${Math.random() * 100}vw`;
    dot.style.top = `${Math.random() * 100}vh`;
    container.appendChild(dot);
}
/*
    {
        "PATWIN":"9318212123",
        "JACE":"9318212124",
    }
*/
const database1 = [
    {
        question : "when was the panda given out,what day?",
        options : ["may 3rd", "may 2nd ", "feb 2nd", "you dumb(no answer)"],
        answer  : "may 3rd" 
    },

    {
        question : "which one is not a weather event?",
        options : ["Disco Party", "Solar Eclipse", "Alien Invasion", "Radioactive rocket"],
        answer  :  "Radioactive rocket"
    },

    {
        question : "what is the name of the pet that gives oil mutation",
        options : ["go down", "go down", "go down", "junk bot"],
        answer  :  "junk bot"
    },

    {
        question : "which mutation gives 125X",
        options : ["disco", "voidtouch", "out of order", "out of order"],
        answer  :  "disco"
    },

    {
        question :"free point",
        options : ["ok", "ok", "ok", "ok"],
        answer  :  "ok"
    },
]


const DropDown = document.getElementById("drop-down");
const StartButton = document.getElementById("start-btn");
const TimerLabel = document.getElementById("timer-label");
const QuestionLabel = document.getElementById("questions");
const OptionContainer = document.getElementById("options-container");
const Scorelabel = document.getElementById("score-label")
const feedbacklable = document.getElementById("feedback-label")
const ProgressBar = document.getElementById("progress-fill")
const BgmDropdown = document.getElementById("bgm-dropdown");
const BgmButton = document.getElementById("music-btn");

let CurrentSong = null;
let IsBgmPlaying = false;

// on bgm dropdown change
BgmDropdown.addEventListener("change", () => {
    
    const SelectedSong = BgmDropdown.value;

    // abort the function if the song cannot be found
    if(!SelectedSong) return;

    // stop and reset previous song if it exists
    if(CurrentSong)
    {
        CurrentSong.pause();
        CurrentSong.currentTime = 0;
    }

    // load and play the new song
    CurrentSong = new Audio(SelectedSong);
    CurrentSong.loop = true;
    CurrentSong.volume = 0.2;
    CurrentSong.play();
    IsBgmPlaying = true;
    BgmButton.textContent = "🔊 Music On";
});

BgmButton.addEventListener(`click`,() => {
    if(IsBgmPlaying)
    {
        CurrentSong.pause()
        BgmButton.textContent = "🔇 Music Off"
        IsBgmPlaying = false;
    }else
    {
        CurrentSong.play()
        BgmButton.textContent = "🔊 Music On"
        IsBgmPlaying = true;
    }
});










alert("Hello");

let timer;
let question_index=0
let score = 0

StartButton.addEventListener('click',startQuiz);
 DisableAllOptionButtons();
 CheckAnswer(item);
 StartButton.addEventListener(click);


function startQuiz()
{
    DropDown.style.display = 'none'
    StartButton.style.display ='none'

    const selectedValue = DropDown.value;

    let message = "";

    switch (selectedValue) {
        case "1":
            message = "grow a garden quiz";
            break;
        case "2":
            message = "gk quiz";
            break;
        case "3":
            message ="rubix cube quiz";
            break;
        default:
            message = "Please select a which quiz you want to do.";
    }

    alert(message);

    // Optional: fill progress bar
    const progress = document.getElementById("progress-fill");
    if (progress) {
        progress.style.width = "100%";
    }

    LoadQustion();
}


function LoadQustion()
{
    if(question_index < database1.length)
    {
        // reset the timer
        TimerLabel.textContent = 15;

        feedbacklable.textContent = "";

        // adjust progress bar's width
        ProgressBar.style.width = `${((question_index + 1) / database1.length) * 100}%`;

        // load a question from the database
        const CurrentQuestionSet = database1[question_index];
        QuestionLabel.textContent = CurrentQuestionSet.question;

        //clear all previous buttons
        OptionContainer.innerHTML='';

        //create a button for each option associated to a question
        CurrentQuestionSet.options.forEach((item) => {
            const button = document.createElement('button');
            button.classList.add('option-btn');
            button.textContent = item;
            OptionContainer.appendChild(button);
        
            button.addEventListener('click', () => {
                DisableAllOptionButtons();
                CheckAnswer(item);
            });
        });


        //turn on the timer
        timer = setInterval(() => {
            TimerLabel.textContent= parseInt(TimerLabel.textContent) - 1;

            if(parseInt(TimerLabel.textContent) === 0 )
            {
                clearInterval(timer);
                CheckAnswer(null);
            }

        },1000);
    } else {
        EndQuiz()
    }
}

function EndQuiz()
{
    if(score < 3)
    {    
     QuestionLabel.textContent = "👏Good job for nothing!👏";
    }
    else
    {
    QuestionLabel.textContent = "👾Your done👾";
    OptionContainer.style.display = 'none'
    }
}
function DisableAllOptionButtons()
{
    const all_option_buttons = document.querySelectorAll('.option-btn');

    all_option_buttons.forEach(button => {
        button.disabled = true;
    });
}
//item - the player selected options
function CheckAnswer(item)
{
    clearInterval(timer);
    const CurrentQuestionSet = database1[question_index];
    let message ="";

    if(item === CurrentQuestionSet.answer)
    {
        score = score + 1;
        message = "You are correct!";
    
    }else if(item === null)
    {
        message = "times up!";
    }
    else
    {
        message = "Incorrect!";
    }

    Scorelabel.textContent = `You scored ${score} points`;
    feedbacklable.textContent = message;
//wait 2 secs before loading the next qs
    setTimeout(()=>{
        question_index = question_index + 1
        LoadQustion();
    },2000);
}

