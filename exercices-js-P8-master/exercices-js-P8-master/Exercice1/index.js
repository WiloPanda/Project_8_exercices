function pairNumbers(num1, num2) {

    let pairs = [];
    if (num1 < num2) {
        for (let i = num1; i <= num2; i++) {
            if (i % 2 === 0) {
                pairs += i + ',';
            }
        }
    } else if (num1 >= num2) {
        pairs += ',';
    }
    pairs = pairs.slice(0, -1);
    return pairs;
}

let totalPairs = pairNumbers(10, 1);
console.log(totalPairs);

export default pairNumbers
