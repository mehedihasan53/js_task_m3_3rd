/*### Task-2: 
You are given an array of numbers. Count how many times the a number is 
repeated in the array. 
sample-input: 
numbers = [5,6,11,12,98, 5]
find: 5
output: 2
<br/>
sample-input: 
numbers = [5,6,11,12,98, 5]
find: 25
output: 0*/

const numbers = [5, 6, 11, 12, 98, 5];
function find(numbers, target) {
    let count = 0;
    for (const num of numbers) {
        if (num === target) {
            count++;
        }
    }
    return count;
}
const result = find(numbers, 5);
const result2 = find(numbers, 25);
console.log(result, result2);