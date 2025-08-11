// ### Task-1:
// Write a function to convert temperature from Celsius to Fahrenheit.
// °F = (°C × (9/5)) + 32

function convert(input) {
    const Fahrenheit1 = (input * (9 / 5)) + 32;
    return Fahrenheit1;
}
const Fahrenheit = convert(21.5);
console.log(Fahrenheit);