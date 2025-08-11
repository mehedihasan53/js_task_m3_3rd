function evenSum(numbers) {
    let sum = [];
    for (const number of numbers) {
        if (number % 2 === 0) {
            sum.push(number);
        }
    }
    console.log(sum);
    let sum1 = 0;
    for (const numberSum of sum) {
        sum1 = sum1 + numberSum;
    }
    console.log(sum1);
    const count = sum.length
    console.log(count);

    total = sum1 / count;

}

const numbers = [12, 4, 25, 5, 63, 4, 52, 43, 552, 1232];
const sum = evenSum(numbers);
console.log(total);