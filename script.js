function multiply(...args) {
    var validNumbers = [];
    for (var i = 0; i < args.length; i++) {
        var num = parseFloat(args[i]);
        if (!isNaN(num)) {
            validNumbers.push(num);
        }
    }
    if (validNumbers.length === 0) {
        return 1;
    }
    var result = 1;
    for (var i = 0; i < validNumbers.length; i++) {
        result *= validNumbers[i];
    }
    return result;
}

document.getElementById('multiply-btn').addEventListener('click', function() {
    var input = document.getElementById('numbers').value;
    var resultElement = document.getElementById('result');

    if (input.trim() === '') {
        resultElement.textContent = 'Please enter some numbers.';
        console.log('Parsed array:', []);
        return;
    }

    var parts = input.split(',');
    console.log('Parsed array:', parts);

    var result = multiply.apply(null, parts);
    resultElement.textContent = 'Result: ' + result;
});
