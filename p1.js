
// তোমাকে একটা অ্যারে দেওয়া আছে যেখানে সংখ্যা আর স্ট্রিং দুই ধরনের ভ্যালু মিশ্রিত আছে।
// তোমার কাজ:
// সব ডুপ্লিকেট রিমুভ করবে।
// নামগুলো (স্ট্রিং) আগে আসবে, তারপরে সংখ্যাগুলো।
// আউটপুট অ্যারেতে সবকিছু ইউনিক হবে।
// const mixed = ["Rafi", 10, "Sakib", 20, "Rafi", 10, "Mehedi", 20, 30, "Sakib"];
// // তোমার ফাংশন আউটপুট দেবে:
// ["Rafi", "Sakib", "Mehedi", 10, 20, 30]

const mixed = ["Rafi", 10, "Sakib", 20, "Rafi", 10, "Mehedi", 20, 30, "Sakib"];

function separateAndRemoveDuplicate(items) {
    const stringValue = [];
    const numberValue = [];

    for (const value of items) {
        if (typeof value === "string") {
            if (stringValue.includes(value) === false) {
                stringValue.push(value);
            }

        }
        else if (typeof value === "number") {
            if (numberValue.includes(value) === false) {
                numberValue.push(value);
            }
        }
    }
    const finalValue = [];
    for (const string of stringValue) {
        finalValue.push(string);
    }
    for (const number of numberValue) {
        finalValue.push(number);
    }
    return finalValue;
    // return [...stringValue, ...numberValue];

}
const result = separateAndRemoveDuplicate(mixed);
console.log(result);