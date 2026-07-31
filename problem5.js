function averageResponseTime(times) {
    if (!Array.isArray(times) || times.length === 0) {
        return "Invalid";
    }



    let total = 0;
    for (let i = 0; i < times.length; i++) {

        if (typeof times[i] !== 'number') {
            return 'Invalid';
        }

        total += times[i];
    }

    return Math.floor(total / times.length);
}
console.log(averageResponseTime([120, "200", 150]));