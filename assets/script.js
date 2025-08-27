'use strict';
const score0El = document.querySelector('#score--0');
const score1El =document.getElementById('score--1');
const diceEl = document.querySelector('.dice');
const btnNew =document.querySelector('.btn--new');
const btnRoll =document.querySelector('.btn--roll');
const btnhold=document.querySelector('.btn--hold');
const current0El=document.getElementById('current--0');
const current1El =document.getElementById('current--1');
const player0El=document.querySelector('.player--0');
const player1El=document.querySelector('.player--1')

let scores,currentScore,acctivePlayer,playing;


const init=function(){
    scores =[0,0];
    currentScore=0;
    acctivePlayer=0;
    playing=true;

    current0El.textContent=0;
    current1El.textContent=0;
    score0El.textContent=0;
    score1El.textContent=0;
    diceEl.classList.add('hidden');
    player0El.classList.remove('player--winner');
    player1El.classList.remove('player--winner');
    player0El.classList.remove('player--winner');
    player1El.classList.remove('player--active');
}
init();

const swichPlayer = function(){
    currentScore=0;
    acctivePlayer = acctivePlayer === 0 ? 1 :0;
    player0El.classList.toggle('player--active');
    player1El.classList.toggle('player--active');

}


btnRoll.addEventListener('click',function(){
    if(playing){
        const dice = Math.trunc(Math.random()*6)+1;
        diceEl.classList.remove('hidden');
        diceEl.src=`./assets/images/dice-${dice}.png`;
        if(dice !== 1){
            currentScore+=dice;
            document.getElementById(`current--${acctivePlayer}`).textContent=currentScore;
        }
        else{
            swichPlayer();
        }
    }
  
});

btnhold.addEventListener('click',function(){
    if(playing){
    scores[acctivePlayer]+=currentScore;
    document.getElementById(`score--${acctivePlayer}`).textContent=scores[acctivePlayer];
    if (scores[acctivePlayer] >= 20) {
    playing=false;    
  document.querySelector(`.player--${acctivePlayer}`).classList.add('player--winner');
  document.querySelector(`.player--${acctivePlayer}`).classList.remove('player--active');
 
}
 else {
  swichPlayer();
}
}
});

btnNew.addEventListener('click',init);