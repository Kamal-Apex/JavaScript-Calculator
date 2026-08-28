let changer = document.querySelector('#theme-changer')
let theme = 'dark'

const themes = {
    turnDark: () => {
        theme = 'dark'
        changer.setAttribute('src', './assets/icons/circle-half-stroke-solid-full.svg')
        document.querySelector('body').style.backgroundImage = 'url("./assets/images/dark_bg.jpg")'
        document.documentElement.style.setProperty('--primary', '#1D1616')
        document.documentElement.style.setProperty('--secondary', '#8E1616')
        document.documentElement.style.setProperty('--bg-one', '#D84040')
        document.documentElement.style.setProperty('--text', '#EEEEEE')
        document.documentElement.style.setProperty('--shadow', 'rgb(17, 17, 17)')
    },
    turnLight: () => {
        theme = 'light'
        changer.setAttribute('src', './assets/icons/sun-solid-full.svg')
        document.querySelector('body').style.backgroundImage = 'url("./assets/images/light_bg.jpg")'
        document.documentElement.style.setProperty('--primary', '#FCD8CD')
        document.documentElement.style.setProperty('--secondary', '#EBD6FB')
        document.documentElement.style.setProperty('--bg-one', '#FEEBF6')
        document.documentElement.style.setProperty('--text', '#687FE5')
        document.documentElement.style.setProperty('--shadow', 'rgb(156, 156, 156)')
    }
}

theme - changer.addEventListener('click', () => {
    if (theme == 'dark') {
        themes.turnLight()
    }
    else {
        themes.turnDark()
    }
})

// --------------------------------Theme changer------------------------------------------------------------//
//---------------------------------calculator-------------------------------------------------------------//

let result = document.querySelector('input[name="result"]')
let entry = document.querySelector('input[name="entry"]')

let _1 = document.querySelector('#_1')
let _2 = document.querySelector('#_2')
let _3 = document.querySelector('#_3')
let _4 = document.querySelector('#_4')
let _5 = document.querySelector('#_5')
let _6 = document.querySelector('#_6')
let _7 = document.querySelector('#_7')
let _8 = document.querySelector('#_8')
let _9 = document.querySelector('#_9')
let _0 = document.querySelector('#_0')
let _dot = document.querySelector('#_dot')
let ac = document.querySelector('#ac')
let backspace = document.querySelector('#back-space')
let plus = document.querySelector('#_plus')
let multiply = document.querySelector('#_mul')
let minus = document.querySelector('#_minus')
let devision = document.querySelector('#_devi')
let reminder = document.querySelector('#_remin')
let braket = document.querySelector('#angel')
let equal = document.querySelector('#_equal')

_0.addEventListener('click', () => {
    entry.value += '0'
})
_1.addEventListener('click', () => {
    entry.value += '1'
})
_2.addEventListener('click', () => {
    entry.value += '2'
})
_3.addEventListener('click', () => {
    entry.value += '3'
})
_4.addEventListener('click', () => {
    entry.value += '4'
})
_5.addEventListener('click', () => {
    entry.value += '5'
})
_6.addEventListener('click', () => {
    entry.value += '6'
})
_7.addEventListener('click', () => {
    entry.value += '7'
})
_8.addEventListener('click', () => {
    entry.value += '8'
})
_9.addEventListener('click', () => {
    entry.value += '9'
})
_dot.addEventListener('click', () => {
    entry.value += '.'
})
ac.addEventListener('click', () => {
    entry.value = null
    result.value = null
})
plus.addEventListener('click', () => {
    entry.value += ' + '
})
multiply.addEventListener('click', () => {
    entry.value += ' * '
})
reminder.addEventListener('click', () => {
    entry.value += ' % '
})
devision.addEventListener('click', () => {
    entry.value += ' / '
})
minus.addEventListener('click', () => {
    entry.value += ' - '
})
equal.addEventListener('click', () => {
    result.value = eval(entry.value)
})
backspace.addEventListener('click', () => {
    if(entry.value.charAt(entry.value.length - 1) == ' '){
        entry.value = entry.value.slice(0, entry.value.length - 3)
    }
    else{
        entry.value = entry.value.slice(0, entry.value.length - 1)
    }
})
braket.addEventListener('click', () => {
    if(entry.value.indexOf('(') >= 0){
        entry.value += ')'
    }
    else{
        entry.value += '('
    }
})
