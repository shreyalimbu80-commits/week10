var day = parseInt(prompt("Enter number (1-7):"));

if (day >= 1 && day <= 7) {
    switch(day) {
        case 1: alert("Sunday"); break;
        case 2: alert("Monday"); break;
        case 3: alert("Tuesday"); break;
        case 4: alert("Wednesday"); break;
        case 5: alert("Thursday"); break;
        case 6: alert("Friday"); break;
        case 7: alert("Saturday"); break;
    }
} else {
    alert("Invalid Input");
}