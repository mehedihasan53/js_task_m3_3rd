// ### Task-3:
// Write a function to count the number of vowels in a string.

function vowel(string) {
    const vowels = "aeiouAEIOU";
    let count = 0;
    for (const char of string) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}
const result = vowel("Hello World");
console.log(result);
