var images = ["lily.jpg", "sky.jpg", "sun.jpg", "swan.jpg"];

var output = "";

for (var i = 0; i < images.length; i++) {
    output += "<img src='" + images[i] + "' width='100'><br>";
}

document.getElementById("output").innerHTML = output;