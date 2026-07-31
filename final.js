//Problem-01: Match Winner
function matchWinner(teamAGoals, teamBGoals) {
    if (typeof teamAGoals === 'number' && typeof teamBGoals === 'number') {

        if (teamAGoals > teamBGoals) {
            return 'Team A Won';
        } else if (teamBGoals > teamAGoals) {
            return 'Team B Won';
        } else {
            return "Draw";
        }
    } else {

        return 'Invalid';
    }


}

//Problem-02: Elevator Weight Safety Checker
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

//Problem-03: AI Token Cost Calculator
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

//Problem-04: Top Rated Restaurant Finder
function topRatedRestaurant(restaurants) {

    if (Array.isArray(restaurants) && restaurants.length !== 0) {

        let topRestaurant = restaurants[0];

        for (const restaurant of restaurants) {

            if (restaurant.rating > topRestaurant.rating) {
                topRestaurant = restaurant;
            }
        }

        return topRestaurant.name.toUpperCase();

    } else {
        return 'Invalid';
    }
}

//Problem-05: Debugging Challenge - API Response Time Monitor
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


