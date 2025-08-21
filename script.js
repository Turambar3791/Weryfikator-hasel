const password = document.querySelector('#password'), 
    quantityOfLetter = document.querySelector('#quantityOfLetter'),
    smallLetter = document.querySelector('#smallLetter'),
    capitalLetter = document.querySelector('#capitalLetter'),
    digit = document.querySelector('#digit'),
    specialCharacter = document.querySelector('#specialCharacter'),
    passwordsPower = document.querySelector('#passwordsPower');

let letterAmountFlag = false,
    smallLetterFlag = false,
    capitalLetterFlag = false,
    digitFlag = false,
    specialCharacterFlag = false;

let mainFunction = () => {
    checkLetterAmount();
    checkSmallLetter();
    checkCapitalLetter();
    checkDigit();
    checkSpecialCharacter();
    if (password.value == "") letterAmountFlag = smallLetterFlag = capitalLetterFlag = digitFlag = specialCharacterFlag = false;
    (letterAmountFlag) ? quantityOfLetter.innerHTML = '✅' : quantityOfLetter.innerHTML = '❌';
    (smallLetterFlag) ? smallLetter.innerHTML = '✅' : smallLetter.innerHTML = '❌';
    (capitalLetterFlag) ? capitalLetter.innerHTML = '✅' : capitalLetter.innerHTML = '❌';
    (digitFlag) ? digit.innerHTML = '✅' : digit.innerHTML = '❌';
    (specialCharacterFlag) ? specialCharacter.innerHTML = '✅' : specialCharacter.innerHTML = '❌';
    showPowerOfPassword();
}

let checkLetterAmount = () => {
    let count = 0;
    for (var i = 0; i < password.value.length; i++) 
    {
        count++;
        (count>=8) ? letterAmountFlag = true : letterAmountFlag = false;
    }
}

let checkSmallLetter = () => (password.value.search(/[a-z]/) >= 0) ? smallLetterFlag = true : smallLetterFlag = false;

let checkCapitalLetter = () => (password.value.search(/[A-Z]/) >= 0) ? capitalLetterFlag = true : capitalLetterFlag = false;

let checkDigit = () => (password.value.search(/[0-9]/) >= 0) ? digitFlag = true : digitFlag = false;

let checkSpecialCharacter = () => (password.value.search(/[\!\@\#\$\%\^\&\*\)\(\+\=\.\<\>\{\}\[\]\:\;\'\"\|\~\`\_\-]/g) >= 0) ? specialCharacterFlag = true : specialCharacterFlag = false;

let showPowerOfPassword = () => {
    let flags = [letterAmountFlag, smallLetterFlag, capitalLetterFlag, digitFlag, specialCharacterFlag];
    let power = 0;
    for (var i = 0; i < flags.length; i++) if (flags[i]) power++;
    if (power == 5) passwordsPower.innerHTML = 'bardzo dobre';
    else if (power == 4) passwordsPower.innerHTML = 'dobre';
    else if (power == 3) passwordsPower.innerHTML = 'średnie';
    else if (power == 2) passwordsPower.innerHTML = 'słabe';
    else if (power == 1) passwordsPower.innerHTML = 'bardzo słabe';
    else passwordsPower.innerHTML = 'brak';
}

password.addEventListener('input', mainFunction);   