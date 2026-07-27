function updateScore(){
                document.querySelector('.js-score').innerText = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
            }
        function showResult( result){
            document.querySelector('.js-result').innerText = `Result: ${result}`;
        }
        function showMoves(userChoice, computerChoice){
            document.querySelector('.js-moves').innerHTML = `You
            <img src = "img/${userChoice.toLowerCase()}.png" class = "move-button " >  
            <img src = "img/${computerChoice.toLowerCase()}.png" class = "move-button " >Computer `;        
         
        }
        
        

        
        
        let score = JSON.parse(localStorage.getItem('score'));

        function resetScore(){
            score.wins = 0;
            score.losses = 0;
            score.ties = 0;
            localStorage.removeItem('score');
             alert(`Score has been reset!
             \nWins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`);

            updateScore();
        }
        if(score === null){
            score = {
                wins : 0,
                losses : 0,
                ties : 0
            }

        } 
         updateScore();
        

        function playGame(userChoice) {
            const randomNumber = Math.random();
            let computerChoice = '';

            if (randomNumber < 0.34) {
                computerChoice = 'Rock';
            } else if (randomNumber < 0.67) {
                computerChoice = 'Paper';
            } else {
                computerChoice = 'Scissors';
            }

            let result = '';

            if (userChoice === computerChoice) {
                result = 'Tie';
            } else if (
                (userChoice === 'Rock' && computerChoice === 'Scissors') ||
                (userChoice === 'Paper' && computerChoice === 'Rock') ||
                (userChoice === 'Scissors' && computerChoice === 'Paper')
            ) {
                result = 'You win';
            } else {
                result = 'You lose';
            }


            if (result === 'You win') {
                score.wins++;
            } else if (result === 'You lose') {
                score.losses++;
            } else {
                score.ties++;
            }
            
            localStorage.setItem('score',JSON.stringify(score));
            updateScore();
            showResult(result);
            showMoves(userChoice, computerChoice);
            
    
        }

            
