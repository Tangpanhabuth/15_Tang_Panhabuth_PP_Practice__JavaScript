let isRunning=false;
let startTimes =0
let elapTime =0;
let timer = null;

function startTime(){

    if(!isRunning){
        startTimes = Date.now()-elapTime
        timer = setInterval(update, 1000)
        isRunning = true
    }
}

function resetTime(){
    clearInterval(timer);
    isRunning = false;
    startTimes = 0;
    elapTime = 0;
    display.textContent = "00:00:00";

}

function stopTime(){
    if(isRunning){
        clearInterval(timer)
         elapTime = Date.now() - startTimes
         isRunning =false
    }

}

function update(){

    const timeNow = Date.now()
    elapTime = timeNow - startTimes
    
    let hour = Math.floor(elapTime/ (1000 *60*60) )
    let min = Math.floor(elapTime/ (1000 *60)%60 )
    let sec = Math.floor(elapTime/ 1000 %60) 

    hour = hour.toString().padStart(2, "0");
    min = min.toString().padStart(2, "0");
    sec = sec.toString().padStart(2, "0");

    display.textContent = `${hour}:${min}:${sec}`

}

function nowTime(){
    clearInterval(timer)
    isRunning=false
    elapTime = 0;
    startTimes = 0;
    const now = new Date()
    
    let hour = now.getHours()
    let min = now.getMinutes()
    let sec = now.getSeconds()

    hour = hour.toString().padStart(2, "0");
    min = min.toString().padStart(2, "0");
    sec = sec.toString().padStart(2, "0");

    display.textContent = `${hour}:${min}:${sec}`
}