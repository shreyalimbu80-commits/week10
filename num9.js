var array = [1, 2, 3, 4, 5];
var sum = 0;
var product = 1;

for (var i = 0; i < array.length; i++) {
    sum += array[i];
    product *= array[i];
}

alert("Sum = " + sum + "\nProduct = " + product);