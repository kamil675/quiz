document.addEventListener("DOMContentLoaded",()=>{
    const startBtn=document.getElementById("start-btn");
    const nextBtn=document.getElementById("next-btn");
    const restartBtn=document.getElementById("restart-btn");    
    const questionContainer=document.getElementById("question-container");    
    const questionText=document.getElementById("question-text");    
    const choicesList=document.getElementById("choices-list");    
    const resultContainer=document.getElementById("result-container");    
    const scoreDisplay=document.getElementById("score");   
    
    const questions=[
        {
            question: "what is the capital of france?",
            choices:["paris","london","berlin","madrid"],
            answer: "paris",
        },
        {
            question: "which planit is known as red planit?",
            choices:["mars","venus","jupiter","saturn"],
            answer: "mars",  
        },
        {
            question: "who wrote hamlet?",
            choices:["charles dickens","jane austen","william shakespeare","mark twin"],
            answer: "william shakespeare",  
        },
    ];
    let currentQuestionIndex=0;
    let score=0;
    startBtn.addEventListener("click", startquiz);
    nextBtn.addEventListener("click", ()=>{

    })
    function startquiz(){
        startBtn.classList.add("hidden");
        resultContainer.classList.add("hidden");
        questionContainer.classList.remove("hidden");
        showQuestion();
    }   

    function showQuestion(){
        nextBtn.classList.add("hidden");
        questionText.textContent=questions[currentQuestionIndex].question;
        choicesList.innerHTML="";
        questions[currentQuestionIndex].choices.forEach((choice)=>{
            const li=document.createElement("li");
            li.textContent=choice;
            // currentQuestionIndex++;
            li.addEventListener("click",()=>selectAnswer(choice));
            choicesList.appendChild(li);
        })
    }

    function selectAnswer(choice){
        const correctAnswer= questions[currentQuestionIndex].answer;
        if(choice=== correctAnswer){
            score++;
        }
        
        nextBtn.classList.remove("hidden");
    }
    nextBtn.addEventListener("click",()=>{
        currentQuestionIndex++;
        if(currentQuestionIndex<questions.length){
        showQuestion();
        }
        else{
            showResult();
        }
    })
    function showResult(){
        // nextBtn.classList.add("hidden");
        // startBtn.classList.add("hidden");
        questionContainer.classList.add("hidden");
        resultContainer.classList.remove("hidden");
        scoreDisplay.innerText=`${score} out of ${questions.length}`;
        restartBtn.addEventListener("click",restartquiz);


    }
    function restartquiz(){
        currentQuestionIndex=0;
        score=0;
        resultContainer.classList.add("hidden");
        startquiz();
    }


});