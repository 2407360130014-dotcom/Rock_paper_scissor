let userScore = 0;
let CompScore = 0;

const choice = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const CompScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
 const options = ["rock", "paper","scissors"];
 const randIdx = Math.floor(Math.random() * 3);
 return options[randIdx];
  
// rock, paper , scissors  
}
 const drawGame = () => {
   console.log("game was draw./");
    msg.innerText = "game was draw (same same).play again. ";
     msg.style.background = "#081b31";
 };
  const showWinner = (userWin,userChoice,CompChoice) => {
     if(userWin) {
      // userScore++;
      // userScorePara.innerText = userScore;
      console.log("you win !");
      msg.innerText = `You Win !,your ${userChoice} beats ${CompChoice}`;
      msg.style.background = "green";
     } else {
      //  CompScore++;
      // CompScorePara.innerText = CompScore;
      console.log("you lose !");
       msg.innerText = `You lost ! ${CompChoice} beats your ${userChoice}`;
        msg.style.background = "red";
     }
  };


const playGame = (userChoice) => {
  console.log("user choice = ",userChoice)
  //Generate computer choice
  const CompChoice = genCompChoice ();
  console.log("comp choice = ",CompChoice);

  if(userChoice === CompChoice) {
   drawGame();
  }else {
    let userWin = true;
    if (userChoice === "rock") {
      // scissors , paper
      CompChoice === "paper" ? false :  true;
    } else if (userChoice === "paper") {
      // rock, scissors
     userWin = CompChoice === "scissors" ? false :true;
    } else {
      // rock, paper
      userWin = CompChoice === "rock" ? false : true;
    }
    showWinner(userWin ,userChoice,CompChoice);
  }
};

choice.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    // console.log("choice was clicked", userChoice);
    playGame(userChoice);
  });
});