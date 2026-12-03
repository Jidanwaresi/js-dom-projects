let hrs = document.querySelector("#hrs");
let mins = document.querySelector("#mins");
let seconds = document.querySelector("#seconds");
let ms = document.querySelector("#ms");


let msTime = 0;
let secondsTime = 0;
let minsTime = 0;
let hoursTime = 0;

let startBtn = document.querySelector("#On-btn");
let stopBtn = document.querySelector("#off-btn");
let resetBtn = document.querySelector("#reset-btn");

startBtn.addEventListener("click", () => {
    interval=setInterval(() => {
        msTime+=10;
        ms.textContent = msTime;
        if (msTime == 1000) {
            msTime = 0;
            if (secondsTime === 60) {
                secondsTime = 0;
                if (minsTime == 60) {
                    minsTime = 0;
                    if (hoursTime == 12) {
                        hoursTime = 0;
                    }
                    hoursTime++;
                    hrs.textContent = hoursTime;
                }
                minsTime++;
                mins.textContent = minsTime;
            }
            secondsTime++;
            seconds.textContent = secondsTime;
        }
    }, 10);

    startBtn.disabled=true;
});

stopBtn.addEventListener("click", ()=>{
    clearInterval(interval);
    startBtn.disabled=false;
})

resetBtn.addEventListener("click", ()=>{

msTime = 0;
secondsTime = 0;
minsTime = 0;
hoursTime = 0;

hrs.textContent="00";
mins.textContent="00";
seconds.textContent="00";
ms.textContent="00";

})
