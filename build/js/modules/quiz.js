'use strict';

function CreateQuestions()
{
          const quiz = [
          {
            question: "Какой цвет у молока?",
            options: ["Белый", "Серый", "Желтоватый"],
            correctAnswer: 0
        },
        {
            question: "Какой цвет неба?",
            options: ["Красный","Зеленый","Голубой"],
            correctAnswer: 2
        },
        {
            question: "Сколько дней в неделе?",
            options: ["Шесть", "Семь", "Восемь"],
            correctAnswer: 1
        },
        {
            question: "Сколько у человека пальцев на одной руке?",
            options: ["Четыре", "Шесть", "Пять"],
            correctAnswer: 2
        },
    ];

    return quiz;
}

function SrartQuiz(quiz,question,radio){
   //console.log(quiz);
   question.textContent = quiz.question;
   radio[0].checked = true;
   for(let i = 0; i < quiz.options.length; i++)
    {
         radio[i].value = Number(i);
         radio[i].nextElementSibling.textContent = quiz.options[i];
    }
}


function Quiz(){
     let indx_next = 0;
     let indx_radio = 0;

     let right = 0;
     let prev_value = true;
     
    
     const arr = CreateQuestions();
     const len = arr.length;
     
    const frame = document.querySelector('.slider-quiz__frame');
    const slide = frame.querySelector('.slider-quiz__move-questions');  //slider-quiz__move-questions
    
    const radio = document.querySelectorAll('.slider-quiz__radio');

    // console.log(radio);
    const question = frame.querySelector('.slider-quiz__name');

    const btn_next = document.querySelector('[data-test="next-question"]');
    const btn_prev = document.querySelector('[data-test="prev-question"]');
    
   
    const right_answer = document.querySelector('.quiz__correct');
    const no_right_answer = document.querySelector('.quiz__no-correct');
    const title_question = document.querySelector('.quiz__count-question');

    const size = slide.clientWidth;

    title_question.textContent = radio.length;
    
     SrartQuiz(arr[indx_next],question,radio);

    radio.forEach((element, index) => {
        element.addEventListener('click',(event) =>{
            indx_radio = event.target.value;
            console.log('begin = ',indx_radio);
        });
    });
    
     
    btn_next.addEventListener('click',(event)=>{
             let clone = "undefined";
             
            const frame = document.querySelector('.slider-quiz__frame');
            const slide = frame.querySelector('.slider-quiz__move-questions');
            const size = slide.clientWidth;

            
             if(prev_value){

                console.log(arr[indx_next].options,' ',arr[indx_next].correctAnswer,' ',indx_radio);
                 if(arr[indx_next].correctAnswer === Number(indx_radio))
                    {
                        console.log('Правильно');
                        right++;
                    }
                   /* 
                    if(save){
                        radio.forEach((element, index) => {
                            console.log('Удаление first');
                        element.removeEventListener('click',SaveIndex);
                        });
                        save = false;
                    }else{
                        radio.forEach((element, index) => {
                            console.log('Удаление inner');
                        element.removeEventListener('click',SaveIndexInner);
                        });
                    }
                    */
             }
            // console.log('Длина ',len-1,'Index = ',indx_next);
           // console.log('Prev = ',prev_value,'len = ',len-1, ' indx-next = ',indx_next);
             if(len-1 > indx_next){

                     clone = slide.cloneNode(true);
                    // console.log(clone);
                     clone.classList.add('clone-node');
                     frame.appendChild(clone);
                     
                    const question = clone.querySelector('.slider-quiz__name');
                    const radio = clone.querySelectorAll('.slider-quiz__radio');
                      indx_next++;
                      SrartQuiz(arr[indx_next],question,radio);
                        
                        
                    radio.forEach((element, index) => {
                         element.addEventListener('click',(event) => {
                                 indx_radio = event.target.value;
                                 console.log('inner = ',indx_radio);
                                 
                             });
                        });
                
                     frame.style.transition = 'transform 0.4s ease-in-out';  
                     frame.style.transform = 'translateX(' + (-size * indx_next ) + 'px'; 
                     
             }
             else 
                 {
                     prev_value = false;
                     console.log("Неправильных ", Number(len) - Number(right),' Правильных ',right);
                     right_answer.textContent = right;
                     no_right_answer.textContent = len - right;

                     btn_prev.style.visibility = 'visible';
                     btn_prev.style.opacity = '1';

                     btn_next.style.visibility = 'hidden';
                     btn_next.style.opacity = '0';

                    // const clones = document.querySelectorAll('.clone-node');
                     console.log('Конец игры');
                 }
    })

    btn_prev.addEventListener('click',(event) =>{
        frame.style.transform = 'translateX(' + (size * (0) ) + 'px'; 
        
        for (let i = frame.children.length -1; i >= 1; i--)
         {
             frame.removeChild(frame.children[i]);
         }
         right_answer.textContent = '0';
         no_right_answer.textContent = '0';

         btn_prev.style.visibility = 'hidden';
         btn_prev.style.opacity = '0';

         btn_next.style.visibility = 'visible';
         btn_next.style.opacity = '1';

         indx_next = 0;
         indx_radio = 0;

         right = 0;
         prev_value = true;
        
        SrartQuiz(arr[indx_next],question,radio);

    radio.forEach((element, index) => {
        element.addEventListener('click',(event) =>{
            indx_radio = event.target.value;
            console.log('prev = ',indx_radio);
        });
    });
    
   });
}


 export {Quiz,};