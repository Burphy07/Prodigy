const cells = document.querySelectorAll(".cell");

const statusText =
document.getElementById("status");

const restartBtn =
document.getElementById("restart");

const twoPlayerBtn =
document.getElementById("twoPlayerBtn");

const aiBtn =
document.getElementById("aiBtn");

// GAME VARIABLES

let board =
["","","","","","","","",""];

let currentPlayer = "X";

let gameActive = true;

let aiMode = false;

// WIN PATTERNS

const winPatterns = [

  [0,1,2],
  [3,4,5],
  [6,7,8],

  [0,3,6],
  [1,4,7],
  [2,5,8],

  [0,4,8],
  [2,4,6]

];

// MODE BUTTONS

twoPlayerBtn.addEventListener("click", () => {

  aiMode = false;

  twoPlayerBtn.classList.add("active-mode");
  aiBtn.classList.remove("active-mode");

  restartGame();

});

aiBtn.addEventListener("click", () => {

  aiMode = true;

  aiBtn.classList.add("active-mode");
  twoPlayerBtn.classList.remove("active-mode");

  restartGame();

});

// CELL CLICK

cells.forEach(cell => {

  cell.addEventListener("click",
  handleCellClick);

});

function handleCellClick(){

  const index =
  this.dataset.index;

  if(board[index] !== "" || !gameActive){
    return;
  }

  makeMove(index,currentPlayer);

  if(checkWinner(currentPlayer)){

    statusText.innerHTML =
    `Player ${currentPlayer} Wins!`;

    gameActive = false;

    return;

  }

  if(boardFull()){

    statusText.innerHTML =
    "It's a Draw!";

    gameActive = false;

    return;

  }

  // SWITCH PLAYER

  currentPlayer =
  currentPlayer === "X" ? "O" : "X";

  statusText.innerHTML =
  `Player ${currentPlayer}'s Turn`;

  // AI MOVE

  if(aiMode && currentPlayer === "O"){

    setTimeout(aiMove,500);

  }

}

// MAKE MOVE

function makeMove(index,player){

  board[index] = player;

  cells[index].textContent = player;

  cells[index].classList.add(
    player.toLowerCase()
  );

}

// CHECK WINNER

function checkWinner(player){

  return winPatterns.some(pattern => {

    return pattern.every(index => {

      return board[index] === player;

    });

  });

}

// CHECK DRAW

function boardFull(){

  return board.every(cell => cell !== "");

}

// SMART AI (MINIMAX)

function aiMove(){

  let bestScore = -Infinity;

  let move;

  for(let i=0;i<9;i++){

    if(board[i] === ""){

      board[i] = "O";

      let score =
      minimax(board,0,false);

      board[i] = "";

      if(score > bestScore){

        bestScore = score;
        move = i;

      }

    }

  }

  makeMove(move,"O");

  if(checkWinner("O")){

    statusText.innerHTML =
    "AI Wins!";

    gameActive = false;

    return;

  }

  if(boardFull()){

    statusText.innerHTML =
    "It's a Draw!";

    gameActive = false;

    return;

  }

  currentPlayer = "X";

  statusText.innerHTML =
  "Player X's Turn";

}

// MINIMAX ALGORITHM

function minimax(board,depth,isMaximizing){

  if(checkWinner("O")){
    return 10 - depth;
  }

  if(checkWinner("X")){
    return depth - 10;
  }

  if(boardFull()){
    return 0;
  }

  if(isMaximizing){

    let bestScore = -Infinity;

    for(let i=0;i<9;i++){

      if(board[i] === ""){

        board[i] = "O";

        let score =
        minimax(board,
        depth + 1,false);

        board[i] = "";

        bestScore =
        Math.max(score,bestScore);

      }

    }

    return bestScore;

  }

  else{

    let bestScore = Infinity;

    for(let i=0;i<9;i++){

      if(board[i] === ""){

        board[i] = "X";

        let score =
        minimax(board,
        depth + 1,true);

        board[i] = "";

        bestScore =
        Math.min(score,bestScore);

      }

    }

    return bestScore;

  }

}

// RESTART GAME

restartBtn.addEventListener("click",
restartGame);

function restartGame(){

  board =
  ["","","","","","","","",""];

  currentPlayer = "X";

  gameActive = true;

  statusText.innerHTML =
  "Player X's Turn";

  cells.forEach(cell => {

    cell.textContent = "";

    cell.classList.remove("x");
    cell.classList.remove("o");

  });

}