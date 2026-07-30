let noMessages = [
    "🙄 Nope",
    "🏃 Catch me",
    "😂 Nice try",
    "🚫 Wrong button",
    "🪳 Still flying",
    "🤨 Really?",
    "😌 Just press Yes"
];

let noIndex = 0;


// START SCREEN

function startQuiz(){

    document.getElementById("content").innerHTML = `

        <h2>🔍 Loading...</h2>

        <p>Finding boyfriend...</p>

<p>██████████</p>

<p id="detected">
</p>

    `;

    setTimeout(()=>{

    document.getElementById("detected").innerHTML =
    "Boyfriend detected ✅";

},800);


setTimeout(()=>{

    updateProgress(15);

    question1();

},2000);

}



// QUESTION 1

function question1(){

    changeContent(`

        <h2>Level 1 🌙</h2>

        <p>Who's always right?</p>


        <button onclick="question2()">
            😌 tia
        </button>


        <button onclick="question2()">
            akid ente habibeee
        </button>

    `);

}



// QUESTION 2

function question2(){

    updateProgress(35);


    changeContent(`

        <h2>Level 2 ❤️</h2>

        <p>Do you love me?</p>


        <button onclick="cockroachQuestion()">
            ❤️ Yes
        </button>


        <button onclick="cockroachQuestion()">
            ❤️❤️ Yes akiddd
        </button>

    `);

}



// COCKROACH QUESTION

function cockroachQuestion(){

    updateProgress(55);


    changeContent(`

        <h2>🪳 Boss Fight</h2>

        <p>
        Would you still love me if I was a flying cockroach? 🪳
        </p>


        <div id="buttonArea">

    <button onclick="reelsQuestion()">
        ❤️ Yes
    </button>


    <button 
    id="noButton"
    onclick="moveNoButton()"
    ontouchstart="moveNoButton()">

        🙄 No

    </button>

</div>

    `);

}



// MOVING NO BUTTON

function moveNoButton(){

    let button=document.getElementById("noButton");

    button.style.position="absolute";


    button.style.left=
    Math.random()*250+"px";


    button.style.top=
    Math.random()*120+"px";


    button.innerHTML=noMessages[noIndex];


    noIndex++;


    if(noIndex>=noMessages.length){

        noIndex=0;

    }

}



// REELS QUESTION

function reelsQuestion(){

    updateProgress(75);


    changeContent(`


        <h2>📱 Level 4</h2>


        <p>
        If I sent you 53 reels in one hour...
        </p>


        <button onclick="watchedReels()">

            😂 I'd watch them

        </button>


        <button onclick="sendReels()">

            ❤️ I'd send you 53 back

        </button>


    `);

}



// REELS ANSWER 1

function watchedReels(){

    changeContent(`

        <h2>🥺 Hmm...</h2>

        <p>
        Oh...
        </p>

        <p>
        But you still haven't watched the ones I already sent you 😔
        </p>


        <button onclick="finalQuestion()">
            Continue 🌙
        </button>

    `);

}



// REELS ANSWER 2

function sendReels(){

    makeHearts();


    changeContent(`

        <h2> MWAHHHH ❤️</h2>

        <p>
        That is the correct answer.
        </p>


        <button onclick="finalQuestion()">
            Continue 🌙
        </button>

    `);

}



// FINAL QUESTION

function finalQuestion(){

    updateProgress(90);


    changeContent(`

        <h2>Last question 🌙</h2>


        <p>
        Before you sleep...
        </p>


        <p>
        Do you know that I love you? ❤️
        </p>


        <button onclick="finish()">
            ❤️ Obviously
        </button>

    `);

}// END

function finish(){

    updateProgress(100);

    makeHearts();


    changeContent(`

        <h2>❤️</h2>


        <p>
        Correct answer.
        😌
        </p>


        <p>
        I love you ❤️
        </p>


        <p>
        Goodnight 🌙
        </p>


    `);

}

// CHANGE SCREEN

function changeContent(html){

    let content=document.getElementById("content");


    content.style.opacity=0;


    setTimeout(()=>{

        content.innerHTML=html;

        content.style.opacity=1;

    },200);

}



// PROGRESS

function updateProgress(number){

    document.getElementById("progressBar").style.width=
    number+"%";

}



// HEARTS

function makeHearts(){


    for(let i=0;i<50;i++){


        let heart=document.createElement("div");


        heart.className="heart";


        let emojis = ["❤️","💗","💕","✨"];

heart.innerHTML =
emojis[Math.floor(Math.random()*emojis.length)];


        heart.style.left=
        Math.random()*100+"vw";


        heart.style.animationDuration=
        (3+Math.random()*3)+"s";


        document.body.appendChild(heart);



        setTimeout(()=>{

            heart.remove();

        },6000);


    }

}