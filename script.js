let count = 0

const textCount = document.querySelector(".text-count")
const popugButton = document.querySelector(".button-click")
const coinsContainer = document.querySelector(".coins-container")
const imgPopug = document.querySelector(".popug")
const profile = document.querySelector(".profile")
const modalWin = document.querySelector(".modal-overlay")
const closeBut = document.querySelector(".close")
const recordPoints = document.querySelector(".record-points")
const restart = document.querySelector(".button-restart")
let record = Number(localStorage.getItem('popugRecord')) || 0;
recordPoints.innerHTML = `Ваш рекорд: ${record}`


popugButton.addEventListener('click', () => {

    
    count++
    textCount.innerHTML = `ваш счёт: ${count}`
    
    if(count > record) {
        record = count;
        recordPoints.innerHTML = `Ваш рекорд: ${record}`;
    }
        

    coin()

    if(count >= 10){
        imgPopug.src = "image/popug-2.jpg"
        document.querySelector(".one").classList.remove("hidden")
    }
    if(count >= 100){
        imgPopug.src = "image/popug-3.jpg"
        document.querySelector(".two").classList.remove("hidden")
    }
    if(count >= 300){
        imgPopug.src = "image/popug-4.jpg"
        document.querySelector(".three").classList.remove("hidden")
    }
    if(count >= 500){
        imgPopug.src = "image/popug-5.jpg"
        document.querySelector(".four").classList.remove("hidden")
    }
    if(count >= 1000){
        imgPopug.src = "image/popug-6.jpg"
        document.querySelector(".five").classList.remove("hidden")
    }
    if(count >= 5000){
        imgPopug.src = "image/popug-7.jpg"
        document.querySelector(".six").classList.remove("hidden")
    }
    if(count >= 20000){
        imgPopug.src = "image/popug-8.jpg"
        document.querySelector(".seven").classList.remove("hidden")
    }
    if(count >= 100000){
        imgPopug.src = "image/popug-9.jpg"
        document.querySelector(".eight").classList.remove("hidden")
    }
    
});

function coin() {
    const money = document.createElement('div')
    money.className = 'coin'
    
    const moneyImg = document.createElement('img')
    moneyImg.className = 'money'
    moneyImg.src = 'image/money.png'
    moneyImg.alt = 'монетка'
    
    money.appendChild(moneyImg)
    popugButton.appendChild(money)

    const randoms = Math.random() * 200;
    money.style.left = `${randoms}px`

    let position = 10
    const interval = setInterval(() => {
        position += 5
        money.style.bottom = `${position}px`
        
        if (position > 400) {
            clearInterval(interval)
            money.remove()
        }
    }, 15)
}



profile.addEventListener('click', () => {
    modalWin.classList.remove("hidden")
})

closeBut.addEventListener('click', () => {
    modalWin.classList.add("hidden")
})

restart.addEventListener('click', () => {
    count = 0
    textCount.innerHTML = `ваш счёт: ${count}`
    imgPopug.src = "image/popug-1.jpg"
})


