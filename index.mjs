/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./src/assets/restaurant-image2.jpeg"
/*!*******************************************!*\
  !*** ./src/assets/restaurant-image2.jpeg ***!
  \*******************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "102fd8d01fc0da1449e2.jpeg";

/***/ },

/***/ "./src/contact.js"
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   contactPage: () => (/* binding */ contactPage)\n/* harmony export */ });\n\nfunction contactPage(){\n    const content = document.querySelector(\"#content\");\n\n    const header = document.createElement(\"h1\");\n    header.textContent = \"Contact Us\";\n    content.append(header) ;\n\n    const contactDiv = document.createElement(\"div\");\n    contactDiv.className = \"contact card\";\n    const emailPara = document.createElement(\"p\");\n    const phonePara = document.createElement(\"p\");\n    phonePara.textContent = \"phone: 9876543210\";\n    emailPara.textContent = \"email: spicestories@gmail.com\";\n    contactDiv.append(phonePara,emailPara)\n\n    content.append(header,contactDiv);\n};//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvY29udGFjdC5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUNPO0FBQ1A7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvY29udGFjdC5qcz84OWJlIl0sInNvdXJjZXNDb250ZW50IjpbIlxuZXhwb3J0IGZ1bmN0aW9uIGNvbnRhY3RQYWdlKCl7XG4gICAgY29uc3QgY29udGVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjY29udGVudFwiKTtcblxuICAgIGNvbnN0IGhlYWRlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKTtcbiAgICBoZWFkZXIudGV4dENvbnRlbnQgPSBcIkNvbnRhY3QgVXNcIjtcbiAgICBjb250ZW50LmFwcGVuZChoZWFkZXIpIDtcblxuICAgIGNvbnN0IGNvbnRhY3REaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgIGNvbnRhY3REaXYuY2xhc3NOYW1lID0gXCJjb250YWN0IGNhcmRcIjtcbiAgICBjb25zdCBlbWFpbFBhcmEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgICBjb25zdCBwaG9uZVBhcmEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgICBwaG9uZVBhcmEudGV4dENvbnRlbnQgPSBcInBob25lOiA5ODc2NTQzMjEwXCI7XG4gICAgZW1haWxQYXJhLnRleHRDb250ZW50ID0gXCJlbWFpbDogc3BpY2VzdG9yaWVzQGdtYWlsLmNvbVwiO1xuICAgIGNvbnRhY3REaXYuYXBwZW5kKHBob25lUGFyYSxlbWFpbFBhcmEpXG5cbiAgICBjb250ZW50LmFwcGVuZChoZWFkZXIsY29udGFjdERpdik7XG59OyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/contact.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _page_load_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./page-load.js */ \"./src/page-load.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _contact_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./contact.js */ \"./src/contact.js\");\n\n\n\n\nfunction tabMenu(e){\n    if (e.target.nodeName === \"BUTTON\"){\n\n        const content = document.querySelector(\"#content\");\n        content.textContent = \"\";\n        const tab = (e.target.textContent).toLowerCase();\n\n        const removePrevious = document.querySelector(\".active\");\n        if (removePrevious){\n            removePrevious.classList.remove(\"active\");\n        }\n\n        const activeTab = document.querySelector(`#${tab}`);\n        activeTab.classList.add(\"active\");\n\n        if (tab === \"home\"){\n            (0,_page_load_js__WEBPACK_IMPORTED_MODULE_0__.homePage)();\n        }\n        else if (tab === \"menu\"){\n            (0,_menu_js__WEBPACK_IMPORTED_MODULE_1__.menuPage)();\n        }\n        else if (tab === \"contact\"){\n            (0,_contact_js__WEBPACK_IMPORTED_MODULE_2__.contactPage)();\n        }\n    };\n};\n\n(0,_page_load_js__WEBPACK_IMPORTED_MODULE_0__.homePage)();\n\nconst navBar = document.querySelector(\"nav\");\nnavBar.addEventListener(\"click\",tabMenu);\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUF1QztBQUNMO0FBQ007O0FBRXhDO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLHFEQUFxRCxJQUFJO0FBQ3pEOztBQUVBO0FBQ0EsWUFBWSx1REFBUTtBQUNwQjtBQUNBO0FBQ0EsWUFBWSxrREFBUTtBQUNwQjtBQUNBO0FBQ0EsWUFBWSx3REFBVztBQUN2QjtBQUNBO0FBQ0E7O0FBRUEsdURBQVE7O0FBRVI7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL3Jlc3RhdXJhbnQtcGFnZS8uL3NyYy9pbmRleC5qcz83NDU4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7aG9tZVBhZ2V9IGZyb20gXCIuL3BhZ2UtbG9hZC5qc1wiXG5pbXBvcnQge21lbnVQYWdlfSBmcm9tIFwiLi9tZW51LmpzXCJcbmltcG9ydCB7Y29udGFjdFBhZ2V9IGZyb20gXCIuL2NvbnRhY3QuanNcIlxuXG5mdW5jdGlvbiB0YWJNZW51KGUpe1xuICAgIGlmIChlLnRhcmdldC5ub2RlTmFtZSA9PT0gXCJCVVRUT05cIil7XG5cbiAgICAgICAgY29uc3QgY29udGVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjY29udGVudFwiKTtcbiAgICAgICAgY29udGVudC50ZXh0Q29udGVudCA9IFwiXCI7XG4gICAgICAgIGNvbnN0IHRhYiA9IChlLnRhcmdldC50ZXh0Q29udGVudCkudG9Mb3dlckNhc2UoKTtcblxuICAgICAgICBjb25zdCByZW1vdmVQcmV2aW91cyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuYWN0aXZlXCIpO1xuICAgICAgICBpZiAocmVtb3ZlUHJldmlvdXMpe1xuICAgICAgICAgICAgcmVtb3ZlUHJldmlvdXMuY2xhc3NMaXN0LnJlbW92ZShcImFjdGl2ZVwiKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGFjdGl2ZVRhYiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoYCMke3RhYn1gKTtcbiAgICAgICAgYWN0aXZlVGFiLmNsYXNzTGlzdC5hZGQoXCJhY3RpdmVcIik7XG5cbiAgICAgICAgaWYgKHRhYiA9PT0gXCJob21lXCIpe1xuICAgICAgICAgICAgaG9tZVBhZ2UoKTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIGlmICh0YWIgPT09IFwibWVudVwiKXtcbiAgICAgICAgICAgIG1lbnVQYWdlKCk7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAodGFiID09PSBcImNvbnRhY3RcIil7XG4gICAgICAgICAgICBjb250YWN0UGFnZSgpO1xuICAgICAgICB9XG4gICAgfTtcbn07XG5cbmhvbWVQYWdlKCk7XG5cbmNvbnN0IG5hdkJhciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCJuYXZcIik7XG5uYXZCYXIuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsdGFiTWVudSk7XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   menuPage: () => (/* binding */ menuPage)\n/* harmony export */ });\n\nfunction createMenuItems(name,description,price){\n    const menu_item = document.createElement(\"div\");\n    menu_item.classList.add(\"card\")\n    const title = document.createElement(\"h3\");\n    title.textContent = name;\n    const descriptionPara = document.createElement(\"p\");\n    descriptionPara.textContent = description;\n    const pricePara = document.createElement(\"p\");\n    pricePara.className = \"price\"\n    pricePara.textContent = `₹ ${price}`;\n\n    menu_item.append(title,descriptionPara,pricePara);\n\n    return menu_item\n};\n\nfunction menuPage(){\n    const content = document.querySelector(\"#content\");\n\n    const header = document.createElement(\"h1\");\n    header.textContent = \"Menu\";\n    content.append(header);\n\n    const menu = document.createElement(\"div\");\n    menu.className = \"menu\";\n    const item1 = createMenuItems(\"Royal Paneer Tikka\", \"Soft paneer cubes marinated in creamy yogurt, aromatic spices and herbs, grilled to smoky perfection.\", \"279\");\n    const item2 = createMenuItems(\"Crispy Veg Manchurian\", \"Crispy vegetable dumplings tossed in a tangy, spicy Indo-Chinese sauce with fresh spring onions.\", \"229\");\n    const item3 = createMenuItems(\"Dal Makhani Royale\", \"Slow-cooked black lentils simmered overnight with butter, cream and our signature spice blend.\", \"249\");\n    const item4 = createMenuItems(\"Butter Garlic Naan\", \"Soft, freshly baked naan brushed with melted butter and topped with aromatic garlic and coriander.\", \"69\");\n\n    menu.append(item1,item2,item3,item4)\n\n    content.append(header,menu);\n};//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbWVudS5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlDQUFpQyxNQUFNOztBQUV2Qzs7QUFFQTtBQUNBOztBQUVPO0FBQ1A7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcmVzdGF1cmFudC1wYWdlLy4vc3JjL21lbnUuanM/NDJiYyJdLCJzb3VyY2VzQ29udGVudCI6WyJcbmZ1bmN0aW9uIGNyZWF0ZU1lbnVJdGVtcyhuYW1lLGRlc2NyaXB0aW9uLHByaWNlKXtcbiAgICBjb25zdCBtZW51X2l0ZW0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgIG1lbnVfaXRlbS5jbGFzc0xpc3QuYWRkKFwiY2FyZFwiKVxuICAgIGNvbnN0IHRpdGxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgzXCIpO1xuICAgIHRpdGxlLnRleHRDb250ZW50ID0gbmFtZTtcbiAgICBjb25zdCBkZXNjcmlwdGlvblBhcmEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgICBkZXNjcmlwdGlvblBhcmEudGV4dENvbnRlbnQgPSBkZXNjcmlwdGlvbjtcbiAgICBjb25zdCBwcmljZVBhcmEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgICBwcmljZVBhcmEuY2xhc3NOYW1lID0gXCJwcmljZVwiXG4gICAgcHJpY2VQYXJhLnRleHRDb250ZW50ID0gYOKCuSAke3ByaWNlfWA7XG5cbiAgICBtZW51X2l0ZW0uYXBwZW5kKHRpdGxlLGRlc2NyaXB0aW9uUGFyYSxwcmljZVBhcmEpO1xuXG4gICAgcmV0dXJuIG1lbnVfaXRlbVxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIG1lbnVQYWdlKCl7XG4gICAgY29uc3QgY29udGVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjY29udGVudFwiKTtcblxuICAgIGNvbnN0IGhlYWRlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKTtcbiAgICBoZWFkZXIudGV4dENvbnRlbnQgPSBcIk1lbnVcIjtcbiAgICBjb250ZW50LmFwcGVuZChoZWFkZXIpO1xuXG4gICAgY29uc3QgbWVudSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgbWVudS5jbGFzc05hbWUgPSBcIm1lbnVcIjtcbiAgICBjb25zdCBpdGVtMSA9IGNyZWF0ZU1lbnVJdGVtcyhcIlJveWFsIFBhbmVlciBUaWtrYVwiLCBcIlNvZnQgcGFuZWVyIGN1YmVzIG1hcmluYXRlZCBpbiBjcmVhbXkgeW9ndXJ0LCBhcm9tYXRpYyBzcGljZXMgYW5kIGhlcmJzLCBncmlsbGVkIHRvIHNtb2t5IHBlcmZlY3Rpb24uXCIsIFwiMjc5XCIpO1xuICAgIGNvbnN0IGl0ZW0yID0gY3JlYXRlTWVudUl0ZW1zKFwiQ3Jpc3B5IFZlZyBNYW5jaHVyaWFuXCIsIFwiQ3Jpc3B5IHZlZ2V0YWJsZSBkdW1wbGluZ3MgdG9zc2VkIGluIGEgdGFuZ3ksIHNwaWN5IEluZG8tQ2hpbmVzZSBzYXVjZSB3aXRoIGZyZXNoIHNwcmluZyBvbmlvbnMuXCIsIFwiMjI5XCIpO1xuICAgIGNvbnN0IGl0ZW0zID0gY3JlYXRlTWVudUl0ZW1zKFwiRGFsIE1ha2hhbmkgUm95YWxlXCIsIFwiU2xvdy1jb29rZWQgYmxhY2sgbGVudGlscyBzaW1tZXJlZCBvdmVybmlnaHQgd2l0aCBidXR0ZXIsIGNyZWFtIGFuZCBvdXIgc2lnbmF0dXJlIHNwaWNlIGJsZW5kLlwiLCBcIjI0OVwiKTtcbiAgICBjb25zdCBpdGVtNCA9IGNyZWF0ZU1lbnVJdGVtcyhcIkJ1dHRlciBHYXJsaWMgTmFhblwiLCBcIlNvZnQsIGZyZXNobHkgYmFrZWQgbmFhbiBicnVzaGVkIHdpdGggbWVsdGVkIGJ1dHRlciBhbmQgdG9wcGVkIHdpdGggYXJvbWF0aWMgZ2FybGljIGFuZCBjb3JpYW5kZXIuXCIsIFwiNjlcIik7XG5cbiAgICBtZW51LmFwcGVuZChpdGVtMSxpdGVtMixpdGVtMyxpdGVtNClcblxuICAgIGNvbnRlbnQuYXBwZW5kKGhlYWRlcixtZW51KTtcbn07Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/menu.js\n\n}");

/***/ },

/***/ "./src/page-load.js"
/*!**************************!*\
  !*** ./src/page-load.js ***!
  \**************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   homePage: () => (/* binding */ homePage)\n/* harmony export */ });\n/* harmony import */ var _assets_restaurant_image2_jpeg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assets/restaurant-image2.jpeg */ \"./src/assets/restaurant-image2.jpeg\");\n\n\nfunction homePage(){\n\n    const content = document.querySelector(\"#content\");\n\n    const restaurantBranding = document.createElement(\"div\");\n    restaurantBranding.className = \"restaurantBranding\" ;\n    const headline = document.createElement(\"h1\");\n    headline.textContent = \"SPICE STORIES\";\n    const tagline = document.createElement(\"em\");\n    tagline.textContent = \"A Taste Worth Remembering.\";\n    restaurantBranding.append(headline,tagline) ;\n\n    const mainImage = document.createElement(\"img\");\n    mainImage.setAttribute(\"src\",_assets_restaurant_image2_jpeg__WEBPACK_IMPORTED_MODULE_0__);\n    mainImage.setAttribute(\"alt\",\"Restaurant Image\");\n\n    const welcomeMessage = document.createElement(\"h4\");\n    welcomeMessage.textContent = \"Welcome to Spice Stories - Where Every Dish Tells a Delicious Story!\";\n\n    const information = document.createElement(\"div\");\n    information.className = \"information\";\n    const para1 = document.createElement(\"p\");\n    para1.textContent = \"Discover the magic of authentic flavours, aromatic spices and unforgettable dining experiences. At Spice Stories, we bring together traditional Indian favourites and modern culinary creativity to serve food that makes every moment special.\";\n\n    const para2 = document.createElement(\"p\");\n    para2.textContent = \"From delicious starters to mouth-watering main courses and delightful desserts, every dish is prepared with passion, quality ingredients and love.\";\n\n    const para3 = document.createElement(\"p\");\n    para3.textContent = \"Our promise: Fresh Ingredients. Authentic Flavours. Memorable Moments.\";\n\n    information.append(para1,para2,para3)\n\n    content.append(restaurantBranding,mainImage,welcomeMessage,information);\n};//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvcGFnZS1sb2FkLmpzIiwibWFwcGluZ3MiOiI7Ozs7O0FBQStEOztBQUV4RDs7QUFFUDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLGlDQUFpQywyREFBZ0I7QUFDakQ7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL3Jlc3RhdXJhbnQtcGFnZS8uL3NyYy9wYWdlLWxvYWQuanM/NjkwOSJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgcmVzdGF1cmFudEltYWdlMiBmcm9tIFwiLi9hc3NldHMvcmVzdGF1cmFudC1pbWFnZTIuanBlZ1wiO1xuXG5leHBvcnQgZnVuY3Rpb24gaG9tZVBhZ2UoKXtcblxuICAgIGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2NvbnRlbnRcIik7XG5cbiAgICBjb25zdCByZXN0YXVyYW50QnJhbmRpbmcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgIHJlc3RhdXJhbnRCcmFuZGluZy5jbGFzc05hbWUgPSBcInJlc3RhdXJhbnRCcmFuZGluZ1wiIDtcbiAgICBjb25zdCBoZWFkbGluZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKTtcbiAgICBoZWFkbGluZS50ZXh0Q29udGVudCA9IFwiU1BJQ0UgU1RPUklFU1wiO1xuICAgIGNvbnN0IHRhZ2xpbmUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZW1cIik7XG4gICAgdGFnbGluZS50ZXh0Q29udGVudCA9IFwiQSBUYXN0ZSBXb3J0aCBSZW1lbWJlcmluZy5cIjtcbiAgICByZXN0YXVyYW50QnJhbmRpbmcuYXBwZW5kKGhlYWRsaW5lLHRhZ2xpbmUpIDtcblxuICAgIGNvbnN0IG1haW5JbWFnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbWdcIik7XG4gICAgbWFpbkltYWdlLnNldEF0dHJpYnV0ZShcInNyY1wiLHJlc3RhdXJhbnRJbWFnZTIpO1xuICAgIG1haW5JbWFnZS5zZXRBdHRyaWJ1dGUoXCJhbHRcIixcIlJlc3RhdXJhbnQgSW1hZ2VcIik7XG5cbiAgICBjb25zdCB3ZWxjb21lTWVzc2FnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoNFwiKTtcbiAgICB3ZWxjb21lTWVzc2FnZS50ZXh0Q29udGVudCA9IFwiV2VsY29tZSB0byBTcGljZSBTdG9yaWVzIC0gV2hlcmUgRXZlcnkgRGlzaCBUZWxscyBhIERlbGljaW91cyBTdG9yeSFcIjtcblxuICAgIGNvbnN0IGluZm9ybWF0aW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICBpbmZvcm1hdGlvbi5jbGFzc05hbWUgPSBcImluZm9ybWF0aW9uXCI7XG4gICAgY29uc3QgcGFyYTEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgICBwYXJhMS50ZXh0Q29udGVudCA9IFwiRGlzY292ZXIgdGhlIG1hZ2ljIG9mIGF1dGhlbnRpYyBmbGF2b3VycywgYXJvbWF0aWMgc3BpY2VzIGFuZCB1bmZvcmdldHRhYmxlIGRpbmluZyBleHBlcmllbmNlcy4gQXQgU3BpY2UgU3Rvcmllcywgd2UgYnJpbmcgdG9nZXRoZXIgdHJhZGl0aW9uYWwgSW5kaWFuIGZhdm91cml0ZXMgYW5kIG1vZGVybiBjdWxpbmFyeSBjcmVhdGl2aXR5IHRvIHNlcnZlIGZvb2QgdGhhdCBtYWtlcyBldmVyeSBtb21lbnQgc3BlY2lhbC5cIjtcblxuICAgIGNvbnN0IHBhcmEyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gICAgcGFyYTIudGV4dENvbnRlbnQgPSBcIkZyb20gZGVsaWNpb3VzIHN0YXJ0ZXJzIHRvIG1vdXRoLXdhdGVyaW5nIG1haW4gY291cnNlcyBhbmQgZGVsaWdodGZ1bCBkZXNzZXJ0cywgZXZlcnkgZGlzaCBpcyBwcmVwYXJlZCB3aXRoIHBhc3Npb24sIHF1YWxpdHkgaW5ncmVkaWVudHMgYW5kIGxvdmUuXCI7XG5cbiAgICBjb25zdCBwYXJhMyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICAgIHBhcmEzLnRleHRDb250ZW50ID0gXCJPdXIgcHJvbWlzZTogRnJlc2ggSW5ncmVkaWVudHMuIEF1dGhlbnRpYyBGbGF2b3Vycy4gTWVtb3JhYmxlIE1vbWVudHMuXCI7XG5cbiAgICBpbmZvcm1hdGlvbi5hcHBlbmQocGFyYTEscGFyYTIscGFyYTMpXG5cbiAgICBjb250ZW50LmFwcGVuZChyZXN0YXVyYW50QnJhbmRpbmcsbWFpbkltYWdlLHdlbGNvbWVNZXNzYWdlLGluZm9ybWF0aW9uKTtcbn07Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/page-load.js\n\n}");

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ const __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	const cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	const module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ // define getter/value functions for harmony exports
/******/ __webpack_require__.d = (exports, definition) => {
/******/ 	for(var key in definition) {
/******/ 		if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 			Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 		}
/******/ 	}
/******/ };
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ __webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => {
/******/ 	Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ };
/******/ 
/******/ /* webpack/runtime/publicPath */
/******/ (() => {
/******/ 	let scriptUrl;
/******/ 	if (typeof import.meta.url === "string") scriptUrl = import.meta.url
/******/ 	// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 	// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 	if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 	__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ })();
/******/ 
/************************************************************************/
/******/ 
/******/ // startup
/******/ // Load entry module and return exports
/******/ // This entry module can't be inlined because the eval-source-map devtool is used.
/******/ let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 
