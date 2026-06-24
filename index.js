let homeScoreEl = document.getElementById("home-score")
let guestScoreEl = document.getElementById("guest-score")
let homeLetterEl = document.getElementById("home-letter")
let guestLetterEl = document.getElementById("guest-letter")
let homeScore = 0
let guestScore = 0
let time = 120 //2 minutes = 120s
let timeEl = document.getElementById("timer")
let timerInterval = null

function homeIncrement1() {
    homeScore++
    homeScoreEl.textContent = homeScore
}

function homeIncrement2() {
    homeScore += 2
    homeScoreEl.textContent = homeScore
}

function homeIncrement3() {
    homeScore += 3
    homeScoreEl.textContent = homeScore
}

function guestIncrement1() {
    guestScore ++
    guestScoreEl.textContent = guestScore
}

function guestIncrement2() {
    guestScore += 2
    guestScoreEl.textContent = guestScore
}

function guestIncrement3() {
    guestScore += 3
    guestScoreEl.textContent = guestScore
}

function newgame() {
    homeScore = 0
    guestScore = 0
    homeScoreEl.style.color = "white"
    guestScoreEl.style.color = "white"
    homeLetterEl.style.color = "white"
    guestLetterEl.style.color = "white"
    homeScoreEl.textContent = homeScore
    guestScoreEl.textContent = guestScore
    clearInterval(timerInterval)
    timerInterval = null
    time = 120
    updateTimer()
}


function updateTimer() {
    let minutes = Math.floor(time / 60)
    let seconds = time % 60

    if (seconds < 10) {
        seconds = "0" + seconds
    } else {
        seconds = seconds
    }
    timeEl.textContent = `${minutes}:${seconds}`
}

function start() {
    if (timerInterval != null) return
    timerInterval = setInterval(function() {
        if (time > 0) {
            time--
            updateTimer()
        } else {
            clearInterval(timerInterval)
            timerInterval = null
            alert("Game Over!")
            if (homeScore > guestScore) {
                homeScoreEl.style.color = "#ea8306"
                homeLetterEl.style.color = "#ea8306"
            } else if (guestScore > homeScore) {
                guestScoreEl.style.color = "#ea8306"
                guestLetterEl.style.color = "#ea8306"
            } else { 
                guestScoreEl.style.color = "#ea8306"
                guestLetterEl.style.color = "#ea8306"
                homeLetterEl.style.color = "#ea8306"
                homeScoreEl.style.color = "#ea8306"
            }
        }
    }
    , 50)
}

function pause() {
    clearInterval(timerInterval)
    timerInterval = null
}

function reset() {
    clearInterval(timerInterval)
    timerInterval = null
    time = 120
    updateTimer()
}

updateTimer()