
export function contactPage(){
    const content = document.querySelector("#content");

    const header = document.createElement("h1");
    header.textContent = "Contact Us";
    content.append(header) ;

    const contactDiv = document.createElement("div");
    contactDiv.className = "contact card";
    const emailPara = document.createElement("p");
    const phonePara = document.createElement("p");
    phonePara.textContent = "phone: 9876543210";
    emailPara.textContent = "email: spicestories@gmail.com";
    contactDiv.append(phonePara,emailPara)

    content.append(header,contactDiv);
};