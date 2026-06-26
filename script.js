
// HOME PAGE
function searchTrain(){

    localStorage.setItem("from",
        document.getElementById("from").value);

    localStorage.setItem("to",
        document.getElementById("to").value);

    localStorage.setItem("date",
        document.getElementById("date").value);

    window.location.href="results.html";
}



// RESULT PAGE
function bookTrain(train,departure,arrival){

    localStorage.setItem("train",train);
    localStorage.setItem("departure",departure);
    localStorage.setItem("arrival",arrival);

    // Random coach
    let coaches=["S1","S2","S3","A1","A2","B1"];

    let coach=coaches[Math.floor(Math.random()*coaches.length)];

    // Random seat
    let seat=Math.floor(Math.random()*72)+1;

    localStorage.setItem("coach",coach);
    localStorage.setItem("seat",seat);

    window.location.href="booking.html";
}



// BOOKING PAGE
function confirmBooking(){

    localStorage.setItem("passenger",
        document.getElementById("name").value);

    localStorage.setItem("age",
        document.getElementById("age").value);

    localStorage.setItem("gender",
        document.getElementById("gender").value);

    localStorage.setItem("class",
        document.getElementById("Seating").value);

    // Random Ticket ID
    let ticket=Math.floor(Math.random()*90000)+10000;

    localStorage.setItem("ticket",ticket);

    window.location.href="ticket.html";
}



// TICKET PAGE
window.onload=function(){

    if(document.getElementById("ticketId")){

        document.getElementById("ticketId").innerHTML=
        "#"+localStorage.getItem("ticket");

        document.getElementById("passenger").innerHTML=
        localStorage.getItem("passenger");

        document.getElementById("train").innerHTML=
        localStorage.getItem("train");

        document.getElementById("from").innerHTML=
        localStorage.getItem("from");

        document.getElementById("to").innerHTML=
        localStorage.getItem("to");

        document.getElementById("date").innerHTML=
        localStorage.getItem("date");

        document.getElementById("coach").innerHTML=
        localStorage.getItem("coach");

        document.getElementById("seat").innerHTML=
        localStorage.getItem("seat");
    }

}