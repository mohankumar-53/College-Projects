let playagain=true;
while (playagain===true){
    let wantoplay= confirm("DO You want to play rock paper or scissors ?");

    if (wantoplay){
        let playerinput=prompt("Enter Your input for rock paper or scissors");
        let player=playerinput.toLowerCase();
        let options=["rock","paper","scissors"];
        if (options.includes(player)===true){
            let computerinput=(Math.floor(Math.random())*3);
            let computer=options[computerinput]
            let winner= player === computer ? alert(`player's choice: ${player} \n Computer's choice: ${computer} It is a Tie`):player===options[0]&&computer===options[1]?alert(`player's choice: ${player} \n Computer's choice: ${computer} `,"computer wins"):player===options[1]&&computer===options[2]?alert(`player's choice: ${player} \n Computer's choice: ${computer} `,"computer wins"):player===options[2]&&computer===options[0]?alert(`player's choice: ${player} \n Computer's choice: ${computer} `,"computer wins"):alert(`player's choice: ${player} \n Computer's choice: ${computer} `,"Player wins")
        }
        else{
            alert("Enter a proper input for the Game");
        }
    }
    else{
        alert("Thank You")
    }
    playagain=confirm("Do you want to playagin") ? true : false;
}