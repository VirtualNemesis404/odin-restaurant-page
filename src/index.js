import {homePage} from "./page-load.js"
import {menuPage} from "./menu.js"
import {contactPage} from "./contact.js"

function tabMenu(e){
    if (e.target.nodeName === "BUTTON"){

        const content = document.querySelector("#content");
        content.textContent = "";
        const tab = (e.target.textContent).toLowerCase();

        const removePrevious = document.querySelector(".active");
        if (removePrevious){
            removePrevious.classList.remove("active");
        }

        const activeTab = document.querySelector(`#${tab}`);
        activeTab.classList.add("active");

        if (tab === "home"){
            homePage();
        }
        else if (tab === "menu"){
            menuPage();
        }
        else if (tab === "contact"){
            contactPage();
        }
    };
};

homePage();

const navBar = document.querySelector("nav");
navBar.addEventListener("click",tabMenu);
