let hero = document.getElementById("hero");

/* Use spacebar to activate "Zoom-In" animation */
document.addEventListener('keydown', function(e) {
    if (e.key === ' ') {
        console.log("Spacebar was pressed.")
        hero.classList.add("moveCloser");
    }
});

/* Get date and break down is for timeConversion function - date and hours is used in the setSky function */
let date = new Date();
let hours = date.getHours();
let minutes = date.getMinutes();
let seconds = date.getSeconds();

/* Convert milliseconds to a string in case I want to display the time */
/* function timeConversion() {
    let timeString = `${hours}:${minutes}:${seconds}`;
    console.log(timeString);
    return timeString
}; */

/* Used to change color of sky depending on time of day - hours is in military time */
function setSky() {
    if (hours >= 7 && hours <= 17) {
        document.body.classList.add("daytime");
        document.body.classList.remove("nighttime");
    } else {
        document.body.classList.add("nighttime");
        document.body.classList.remove("daytime");
    }

    console.log("Sky has been set.")
}

/* When all of the DOM content loads fire the setSky function to change sky color based on time of day */
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM content fully loaded");
    setSky();
});
