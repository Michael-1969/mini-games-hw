'use strict';

function handleQuantityChange(input) {
    let value = parseInt(input.value);
    value = isNaN(value) ? 1 : value;

    // Execute your code here based on the updated quantity value
   // console.log("Quantity changed:", value);
  }


function updateButtonStates(input,btn_minus,btn_plus) {
    const value = parseInt(input.value);
    btn_minus.disabled = value <= 1;
    btn_plus.disabled = value >= parseInt(input.max);
  }

function decreaseValue(input,btn_minus,btn_plus) {
    let value = parseInt(input.value);
    value = isNaN(value) ? 1 : Math.max(value - 1, 1);
    input.value = value;
    updateButtonStates(input,btn_minus,btn_plus);
    handleQuantityChange(input);
  }

  function increaseValue(input,btn_minus,btn_plus) {
    let value = parseInt(input.value);
    value = isNaN(value) ? 1 : Math.min(value + 1, parseInt(input.max));
    input.value = value;
    updateButtonStates(input,btn_minus,btn_plus);
    handleQuantityChange(input);
  }

  function determiningWinner(comp,you){
    const winner = {
        Камень: 'Ножницы',
        Бумага: 'Камень',
        Ножницы: 'Бумага'
    }

    console.log("you ",you,"comp: ",comp,"Winner: ",winner[comp]);

    if(comp.toLowerCase() === you.toLowerCase()) return 'Ничья';
    return winner[comp] === you ? 'Победил компьютер' : 'Вы выиграли';
}

function Draws(){
    
    const btn_count = document.querySelector(".btn-count");
    const btn_minus = btn_count.querySelector(".btn-count__minus");
    const btn_plus = btn_count.querySelector(".btn-count__plus");
    const input_number = btn_count.querySelector(".btn-count__quantity");
    const btn_play = btn_count.querySelector('.btn-count__play');
    const slider = document.querySelector('.draws__slider');
    const radio_control = document.querySelector('.draws__answer-options');
    const computer_option = document.querySelector('.draws__name');
    const result_game = document.querySelector('.draws__out-result');

    const arr_words = ["Камень","Ножницы","Бумага"];
    let answer = "undefined";
    let randomIndex = Math.floor(Math.random() * arr_words.length);
    let attempts = 0;
    let radio_button = "undefined";

      console.log(arr_words[randomIndex]);

    btn_count.addEventListener('click',(event) =>{
            if (event.target.classList.contains("btn-count__minus")) {
                    decreaseValue(input_number,btn_minus,btn_plus);
            } else if (event.target.classList.contains("btn-count__plus")) {
                    increaseValue(input_number,btn_minus,btn_plus);
            }
    });

    btn_play.addEventListener('click',(event) => {
        // slider.style.transform = 'translateX(0%)' + 'px'; 
        if(attempts === Number(0)){
          slider.style.transform = 'none'; 
          btn_minus.disabled = true;
          btn_plus.disabled = true;
        }
        

        if(answer != 'undefined' && attempts != Number(0)){
            console.log(input_number.value);
            computer_option.textContent = "Варианты компьютера";
            result_game.textContent = '0';
            radio_button.checked = false;
            randomIndex = Math.floor(Math.random() * arr_words.length);
        }

        if(Number(attempts) >= Number(input_number.value))
        {
            computer_option.textContent = "Игра закончена";
            result_game.textContent = '0';
            radio_button.checked = false;
            randomIndex = Number(-1);
            slider.style.transform = 'translateX(-100%)'; 
            btn_minus.disabled = false;
            btn_plus.disabled = false;
            input_number.value = Number(1);
            attempts = Number(0);
        }
         
    })

    radio_control.addEventListener('click',(event) => {
           
        radio_button = event.target;
        computer_option.textContent = arr_words[randomIndex];

        answer = determiningWinner(arr_words[randomIndex],event.target.value);
       // console.log("Ответ: ",answer);
        result_game.textContent = answer;
        if(answer != 'undefined'){
          attempts++;
        }
    });

}

export{Draws};