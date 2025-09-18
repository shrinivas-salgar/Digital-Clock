
let hour = document.querySelector("#hours")
let min = document.querySelector("#minutes")
let sec = document.querySelector("#seconds")



function autochangetime() {
    /*The Date object lets you work with dates and times.
     When you create it with ...new Date()..., it represents the current date and time according to your system clock.*/

    //  More About Date https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
    const now = new Date();

    let dishour = now.getHours();
    let dismin = now.getMinutes();
    let dissec = now.getSeconds();

    // add the zero before the number in single digit number by using ternary operator

    // syntax - condition ? expressionIfTrue : expressionIfFalse;

    dishour = (dishour < 10 ? "0" : " ") + dishour;
    dismin = (dismin < 10 ? "0" : " ") + dismin;
    dissec = (dissec < 10 ? "0" : " ") + dissec;

    hour.innerHTML = dishour;
    min.innerHTML = dismin;
    sec.innerHTML = dissec;
}

setInterval(autochangetime, 1000);



