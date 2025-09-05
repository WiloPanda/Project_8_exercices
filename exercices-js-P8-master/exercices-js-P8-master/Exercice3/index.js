function calculateAverage(numbers) {
    if (numbers === undefined || numbers.length === 0) {
        return "No numbers to calculate average";
    }
    let total = 0;
    console.log(numbers);
    console.log(numbers.length);
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    let resultat = total / numbers.length;
    return resultat;

}

// Exemples d'utilisation de la fonction
console.log(calculateAverage([5, 10, 15])) // retourne 10
console.log(calculateAverage([10, 20, 30, 20])) // retourne 20
console.log(calculateAverage()) // No numbers to calculate average

export default calculateAverage
