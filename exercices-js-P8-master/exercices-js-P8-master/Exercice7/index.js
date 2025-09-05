function convertToBinary() {
    const display = document.getElementById('binaryResult');
    const input = document.getElementById('decimalInput');
    let number = input.value;
    let binary = [];
    if (isNaN(number) || number < 0) {
        return
    }
    while (number > 0) {
        binary.push(number % 2);
        number = parseInt(number / 2);
        console.log(binary);
    }
    binary.reverse();
    let binaryString = parseInt(binary.join(''));

    display.textContent = binaryString;
    return binaryString;
}