const id = [3, 42, 43, 55, 33, 44, 55, 23, 54];
const names = ["Rafi", "Mehedi", "Hasan", "Rafi", "Sakib", "Hasan", "Imran"];


function removeDuplicate(num) {
    const duplicateArray = [];
    for (const array of num) {
        if (duplicateArray.includes(array) === false) {
            duplicateArray.push(array);
        }
    }
    return duplicateArray;
}

const result = removeDuplicate(names);
console.log(result);
