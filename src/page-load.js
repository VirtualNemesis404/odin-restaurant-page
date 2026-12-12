import restaurantImage2 from "./assets/restaurant-image2.jpeg";

export function homePage(){

    const content = document.querySelector("#content");

    const restaurantBranding = document.createElement("div");
    restaurantBranding.className = "restaurantBranding" ;
    const headline = document.createElement("h1");
    headline.textContent = "SPICE STORIES";
    const tagline = document.createElement("em");
    tagline.textContent = "A Taste Worth Remembering.";
    restaurantBranding.append(headline,tagline) ;

    const mainImage = document.createElement("img");
    mainImage.setAttribute("src",restaurantImage2);
    mainImage.setAttribute("alt","Restaurant Image");

    const welcomeMessage = document.createElement("h4");
    welcomeMessage.textContent = "Welcome to Spice Stories - Where Every Dish Tells a Delicious Story!";

    const information = document.createElement("div");
    information.className = "information";
    const para1 = document.createElement("p");
    para1.textContent = "Discover the magic of authentic flavours, aromatic spices and unforgettable dining experiences. At Spice Stories, we bring together traditional Indian favourites and modern culinary creativity to serve food that makes every moment special.";

    const para2 = document.createElement("p");
    para2.textContent = "From delicious starters to mouth-watering main courses and delightful desserts, every dish is prepared with passion, quality ingredients and love.";

    const para3 = document.createElement("p");
    para3.textContent = "Our promise: Fresh Ingredients. Authentic Flavours. Memorable Moments.";

    information.append(para1,para2,para3)

    content.append(restaurantBranding,mainImage,welcomeMessage,information);
};