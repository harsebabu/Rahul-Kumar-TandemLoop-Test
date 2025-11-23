
function generateConditionalSeries(a) {
    let count = Math.ceil(a / 2);
    let result = [];

    for (let i = 1; i <= count * 2; i += 2) {
        result.push(i);
    }

    return result;
}


console.log(generateConditionalSeries(6)); 

