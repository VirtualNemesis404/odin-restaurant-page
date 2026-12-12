
function createMenuItems(name,description,price){
    const menu_item = document.createElement("div");
    menu_item.classList.add("card")
    const title = document.createElement("h3");
    title.textContent = name;
    const descriptionPara = document.createElement("p");
    descriptionPara.textContent = description;
    const pricePara = document.createElement("p");
    pricePara.className = "price"
    pricePara.textContent = `₹ ${price}`;

    menu_item.append(title,descriptionPara,pricePara);

    return menu_item
};

export function menuPage(){
    const content = document.querySelector("#content");

    const header = document.createElement("h1");
    header.textContent = "Menu";
    content.append(header);

    const menu = document.createElement("div");
    menu.className = "menu";
    const item1 = createMenuItems("Royal Paneer Tikka", "Soft paneer cubes marinated in creamy yogurt, aromatic spices and herbs, grilled to smoky perfection.", "279");
    const item2 = createMenuItems("Crispy Veg Manchurian", "Crispy vegetable dumplings tossed in a tangy, spicy Indo-Chinese sauce with fresh spring onions.", "229");
    const item3 = createMenuItems("Dal Makhani Royale", "Slow-cooked black lentils simmered overnight with butter, cream and our signature spice blend.", "249");
    const item4 = createMenuItems("Butter Garlic Naan", "Soft, freshly baked naan brushed with melted butter and topped with aromatic garlic and coriander.", "69");

    menu.append(item1,item2,item3,item4)

    content.append(header,menu);
};