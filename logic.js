const holes = document.querySelectorAll(".hole")

let isRunning = false
let timeoutid;
let score = 0;
let speed = 2000;

function showMole() {

    holes.forEach(hole => hole.classList.remove("mole"))

    const randomHole = holes[Math.floor(Math.random() * holes.length)]
    randomHole.classList.add("mole")

    if (isRunning) {
        timeoutid = setTimeout(() => {
            if (!isRunning) return;
            randomHole.classList.remove("mole")
            showMole();

        }, speed)
    }
}



document.addEventListener("keydown", event => {
    if (event.code === "Space") {
        if (!isRunning) {
            isRunning = true;
            showMole()
        }
        else if (event.code === "Space") {
            if (isRunning) {
                speed = speed - 200
            }
        }
    }
    else if (event.key === "s") {
        isRunning = false;
        clearTimeout(timeoutid);
        holes.forEach(hole => hole.classList.remove("mole"))
        score = 0
        document.getElementById("score").textContent = score
        speed = 2000
    }
}
)

function gameScore() {
    document.addEventListener("click", event => {
        if (isRunning) {
            if (event.target.classList.contains("mole")) {
                event.target.classList.remove("mole");
                score++;
                document.getElementById("score").textContent = score
            }
        }
        else if (!isRunning) {

        }


    }
    )
}

gameScore()
