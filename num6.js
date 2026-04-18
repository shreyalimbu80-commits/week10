var output = "";

for (var i = 1; i <= 10; i++) {
    output += "5 * " + i + " = " + (5 * i) + "<br>";
}

document.getElementById("output").innerHTML = output;