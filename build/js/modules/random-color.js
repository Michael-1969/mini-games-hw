'use strict';

const square = document.querySelector('.random-color__square'),
          codeHEX = document.querySelector('.color-hex'),
          codeRGB = document.querySelector('.color-rgb');
        //   btn = document.getElementById('random-color');


function genarateRandomNumber(max){
    return Math.floor(Math.random() * (max + 1));
}

function generateRGBColor(){
    const _red = genarateRandomNumber(Number(255));
    const _green = genarateRandomNumber(Number(255));
    const _blue = genarateRandomNumber(Number(255));

    return [_red,_green,_blue];
}

function RGBtoHEX(arrayRGB)
{
   return "#" + arrayRGB.map(color => color.toString(16)).join("").padStart(6,"0");
}



function SetColor()
{
    const [r,g,b] = generateRGBColor();
    const colorHEX = RGBtoHEX([r,g,b]);
    square.style.backgroundColor = colorHEX;
    codeHEX.textContent = colorHEX;
    codeRGB.textContent = `rgb(${r},${g},${b})`;
}

square.addEventListener('click',SetColor);




export{SetColor};