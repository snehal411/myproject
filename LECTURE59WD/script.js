const endDate = new Date("23dec, 2025 14:18:44").getTime();
const startDate = new Date().getTime();





let x = setInterval( function updateTimer(){

    const now = new Date().getTime();

    const distanceCovered = now - startDate;
    const distancePending = endDate - now;


    // calculate days min hr sec
    // 1day= 24*60*60*1000ms

    const oneDayInMillis = (24 * 60 * 60 * 1000);

    const oneHourInMillis = (60 * 60 * 1000);

    const oneMinuteInmillis = (60 * 1000);

    const oneSecondInMillis = (1000);

    const days = Math.floor(distancePending / (oneDayInMillis));

    const hrs = Math.floor((distancePending%(oneDayInMillis) / (oneHourInMillis)));


    const min = Math.floor((distancePending%( oneHourInMillis)) / ( oneMinuteInmillis));

    const sec = Math.floor((distancePending%( oneMinuteInmillis)) / (oneSecondInMillis));

    // populate on ui


   
     document.getElementById("days").innerHTML = days;
     document.getElementById("hours").innerHTML = hrs;
     document.getElementById("minutes").innerHTML = min;
     document.getElementById("seconds").innerHTML = sec;

    //  calculate width percentsge for progress bar

    const totalDistance = endDate - startDate;

    const percentageDistance = (distanceCovered / totalDistance)*100;

    // set width for progress bar

    document.getElementById("progress-bar").style.width = percentageDistance + "%";

    if(distancePending < 0){
        clearInterval(x);
        document.getElementsById("countdown").innerHTML = "EXPIRED";
        document.getElementsById("progress-bar").style.width = "100%";
        }

}
, 1000);