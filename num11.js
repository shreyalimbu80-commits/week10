var x = 0;
var array = [];

function add_element_to_array() {
    var value = document.getElementById("text1").value;

    if (value === "") {
        alert("Please enter a value");
        return;
    }

    array[x] = value;
    alert("Element: " + value + " Added at index " + x);
    x++;

    document.getElementById("text1").value = "";
}

function display_array() {
    var e = "<hr/>";

    for (var y = 0; y < array.length; y++) {
        e += "Element " + y + " = " + array[y] + "<br/>";
    }

    document.getElementById("output").innerHTML = e;
}