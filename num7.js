var output = "<table border='1'>";

for (var i = 1; i <= 5; i++) {
    if (i % 2 == 0) {
        output += "<tr style='background-color:lightgray'>";
    } else {
        output += "<tr>";
    }

    output += "<td>Row " + i + "</td>";
    output += "</tr>";
}

output += "</table>";

document.getElementById("output").innerHTML = output;