function calculateAiCost(tokensUsed) {

    if (typeof tokensUsed !== 'number' || tokensUsed < 0) {
        return 'Invalid';
    }

    if (tokensUsed > 500) {

        const paidToken = tokensUsed - 500;
        const cost = Math.floor(paidToken / 100) * 5;
        return cost;
    } else {
        return 0; 
    }

}

console.log(calculateAiCost('500'));