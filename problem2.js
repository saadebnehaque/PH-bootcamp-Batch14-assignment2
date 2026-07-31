function isElevatorSafe(weights) {

    if (!Array.isArray(weights)) {
        return 'Invalid';
    }

    let totalWeigt = 0;

    for (const weight of weights) (
        totalWeigt += weight
    )

    if (totalWeigt <= 400) {
        return true;
    } else {
        return false;
    }

}

console.log(isElevatorSafe("60,75,50"));