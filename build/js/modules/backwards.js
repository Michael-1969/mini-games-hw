'use strict';
/*
function getRandomWord(arr,arr_form){

    const arr_words = ["Помидор","Сердце","Программист","Собака","Кошка","Петрушка",
                       "Головоломка","Дерево","Земля","Этажи","Рубашка","Камера","Игра"];
     let userAttempt = "undefined";
     const randomIndex = Math.floor(Math.random() * arr_words.length);

     const[btn_check,out_result] = [...arr_form];

     arr[1].textContent = arr_words[randomIndex];
     arr[0].focus();
     console.log("Компьютер ввел -> ",arr_words[randomIndex]);

     btn_check.addEventListener('click', (event) => {
            event.preventDefault();
            userAttempt = String(arr[0].value).split('').reverse().join('');
            console.log(userAttempt);
            if(userAttempt.toLowerCase() === arr_words[randomIndex].toLowerCase())
              out_result.textContent = `Верно`;
          else 
             out_result.textContent = `НЕ верно`;
     });
}

function Backwards(){
    
    const input = document.getElementById('backwards-play');
    const word = document.querySelector('.backwards__word');
    
    const button_check = document.querySelector('[data-test="verify"]');
    const button_reset = document.querySelector('[data-test="erase"]');
    const out_result = document.querySelector('.backwards__out-result');

    //упаковываем в массив для отправки в параметры функции
    const arr_expression = [input,word];
    const arr_form = [button_check,out_result];
      
    getRandomWord(arr_expression,arr_form);

    button_reset.addEventListener('click', (event) => {
        event.preventDefault();
        input.value = "";
        out_result.textContent = "";
        getRandomWord(arr_expression,arr_form);
    });

}
*/
function Backwards(){

    const input = document.getElementById('backwards-play');
    const word = document.querySelector('.backwards__word');
    
    const button_check = document.querySelector('[data-test="verify"]');
    const button_reset = document.querySelector('[data-test="erase"]');
    const out_result = document.querySelector('.backwards__out-result');

    const arr_words = ["Помидор","Сердце","Программист","Собака","Кошка","Петрушка",
                       "Головоломка","Дерево","Земля","Этажи","Рубашка","Камера","Игра"];
     let userAttempt = "undefined";
     let randomIndex = Math.floor(Math.random() * arr_words.length);

     
    input.focus();
    word.textContent = arr_words[randomIndex];

     console.log("Компьютер ввел -> ",arr_words[randomIndex]);

     button_check.addEventListener('click', (event) => {
            event.preventDefault();
            userAttempt = String(input.value).split('').reverse().join('');
            console.log(userAttempt);
            if(userAttempt.toLowerCase() === arr_words[randomIndex].toLowerCase())
              out_result.textContent = `Верно`;
          else 
             out_result.textContent = `НЕ верно`;
     });

     button_reset.addEventListener('click', (event) => {
        event.preventDefault();
        input.value = "";
        out_result.textContent = "";
        randomIndex = Math.floor(Math.random() * arr_words.length);
        input.focus();
        word.textContent = arr_words[randomIndex];
    });
}


export {Backwards};