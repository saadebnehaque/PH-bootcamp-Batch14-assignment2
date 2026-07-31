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

console.log(topRatedRestaurant([]));