const H1 = document.getElementById('h1');
const colourCode = document.getElementById('colorCode');
const rgbcode = document.getElementById('rgbcode');
const colourBox = document.getElementById('color-box');
const copyHex = document.getElementById('copy-btn');
const generateBtn = document.getElementById('generate-btn');
const Body = document.getElementById('body');

let color_Code = '';

//This is the func... that generate colours.
function GenerateBtn() {
    const hexChars = '0123456789ABCDEF';
    let hexColor = '#';

    for (let i = 0; i < 6; i++) {
        hexColor += hexChars[Math.floor(Math.random() * 16)];
    };

    //hex code
    colourBox.style.backgroundColor = hexColor;
    colourBox.style.border = hexColor;
    colourCode.innerHTML = hexColor;
    colourCode.style.color = hexColor;

    //rgp code
    const colortext = colourBox.style.backgroundColor;
    rgbcode.innerHTML = colortext;
    rgbcode.style.color = colortext;

    //h1
    H1.style.color = hexColor;

    //body
    //Body.style.backgroundColor = hexColor;
}

//This is the func... that copy hexcode
function CopyHEX() {
    const colorText = colourBox.style.backgroundColor;
    const hexCode = rgbtoHex(colorText);
    const tempInput = document.createElement('input')
    document.body.appendChild(tempInput);
    tempInput.value = hexCode;
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    alert('color copied to clipboard: ' + hexCode);
}

function rgbtoHex(hexColor) {
    const regex = /rgb\((\d+), (\d+), (\d+)\)/;
    const matches = regex.exec(hexColor);
    const r = parseInt(matches[1]);
    const g = parseInt(matches[2]);
    const b = parseInt(matches[3]);
    return "#" + componentToHex(r) + componentToHex(g) + componentToHex(b);
}

function componentToHex(c) {
    const hex = c.toString(16);
    return hex.length == 1 ? "0" + hex : hex;
}

//RESET
function ResetBtn() {
    colourCode.innerHTML = null
    colourBox.style.backgroundColor = null
    rgbcode.innerHTML = null
    H1.style.color = null
    Body.style.backgroundColor = null;
};

//copy copied
function RGB() {
    const colortext = colourBox.style.backgroundColor;
    const tempInput = document.createElement('input');
    document.body.appendChild(tempInput);
    tempInput.value = colortext;
    tempInput.select();
    document.execCommand('copy')
    document.body.removeChild(tempInput);
    alert('color copied to clipboard: ' + colortext);
};