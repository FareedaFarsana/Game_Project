// Round 1
function checkShape(selectedShape){
    const message = document.getElementById("message");
    const buttons = document.querySelectorAll(".options button");

    if(selectedShape === "triangle"){
        message.style.color = "#22c55e";
        message.textContent = "correct! 🎉 You cleared Round 1";

        // disable buttons after correct answer
        buttons.forEach(btn => btn.disabled = true);

        // optional: move to round 2 later
        setTimeout(() => {
            document.getElementById("round1").style.display = "none";
            document.getElementById("round2").style.display = "block";
        }, 1500);

    } else {
        message.style.color = "#ef4444";
        message.textContent = "Wrong ❌ Try again!";
    }
}

// Round 2
function checkNumber(){
    const input = Number(document.getElementById("answerInput").value);
    const message = document.getElementById("round2Message")

    if(input == 16){
        message.style.color = "lime"; 
        message.textContent = "Correct! 🎉 Round 2 cleared";

    setTimeout(()=>{
        document.getElementById("round2").style.display = "none";
        document.getElementById("round3").style.display = "block";
    },1500);    

    } else {
        message.style.color = "tomato"; 
        message.textContent = "Wrong ❌ Try again!";
    }
}

// Round 3
function checkWord(){
    const input = document.getElementById("wordInput").value.toUpperCase();
    const message = document.getElementById("round3Message");

    if(input === "HTML"){
        message.style.color = "lime";
        message.textContent = "Correct! 🎉 Round 3 cleared";

        setTimeout(()=>{
            document.getElementById("round3").style.display = "none";
            document.getElementById("round4").style.display = "block";
            startRound4();  
        },1500);

    } else {
        message.style.color = "tomato";
        message.textContent = "Wrong ❌ Try again!";
    }
}


// Round 4
let currentNumber = 1;
let timeLeft = 10;
let timerInterval;

function shuffleNumbers(){
    const container = document.getElementById("numberContainer");

    // Numbers array
    let numbers = [1,2,3,4,5];

    // Shuffle numbers
    numbers.sort(() => Math.random() - 0.5);

    container.innerHTML = "";  //clear old buttons

    numbers.forEach(num => {
        const btn = document.createElement("button");
        btn.textContent = num;
        btn.onclick = () => checkOrder(num);
        container.appendChild(btn);
    });
}

// Start timer when round 4 opens
function startRound4(){
    currentNumber = 1;
    timeLeft = 10;

    document.getElementById("timer").textContent = timeLeft;

    shuffleNumbers(); //  ADD THIS

    timerInterval = setInterval(()=>{
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;

        if(timeLeft <= 0){
            clearInterval(timerInterval);
            document.getElementById("round4Message").style.color="tomato";
            document.getElementById("round4Message").textContent="⏰ Time Up!";
        }
    },1000);
}


// Check number order
function checkOrder(num){
    const message = document.getElementById("round4Message");

    if(num === currentNumber){
        currentNumber++;

        if(currentNumber > 5){
            clearInterval(timerInterval);

            document.getElementById("round4").style.display = "none";
            document.getElementById("finalScreen").style.display = "block";
        }

    } else {
        message.style.color="tomato";
        message.textContent="Wrong order ❌";
    }
}


// final screen
function restartGame(){
    location.reload();
}

