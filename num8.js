var myColor = ["Red", "Green", "White", "Black"];

var output =
myColor.toString() + "<br>" +
myColor.join() + "<br>" +
myColor.join('+');

document.getElementById("output").innerHTML = output;