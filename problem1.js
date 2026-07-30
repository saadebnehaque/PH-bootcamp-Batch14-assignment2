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

console.log(matchWinner("3", 2));