import { menuArray } from "./data.js";

const menuSection = document.getElementById("menu-section");
const orderSection = document.getElementById("order-section");

function getMenuHTML() {
  let htmlBuilder = "";

  menuArray.forEach((menu) => {
    const { name, ingredients, id, price, emoji, total } = menu;
    const listOfIngredients = ingredients.join(", ");
    htmlBuilder += `
        <div class="menu-container">
          <span class="menu-emoji">${emoji}</span>
          <div class="menu-details">
            <h2 class="menu-name">${name}</h2>
            <p class="menu-ingredients">${listOfIngredients}</p>
            <p class="menu-price">$${price}</p>
          </div>
          <i class="fa-solid fa-plus"></i>
        </div>
        `;
  });

  return htmlBuilder;
}

function getOrderHTML() {
  let htmlBuilder = "";
  let totalPrice = 0;
  menuArray.forEach((menu) => {
    const { name, ingredients, id, price, emoji, total } = menu;
    if (total !== 0) {
      htmlBuilder += `
            <div class="order-container">
                <h3 class="order-name">${name}</h3>
                <p class="order-remove">remove</p>
                <p class="order-price">$${price}</p>
            </div>
        `;
    }
    totalPrice += price;
  });
  if (htmlBuilder !== "") {
    const temp = `
         <h2 id="order-title">Your Order</h2>
         ${htmlBuilder}
         <div class="order-total">
          <h3>Total Price:</h3>
          <p class="total-price">$${totalPrice}</p>
        </div>
         <div class="btn-container">
          <button class="complete-btn">Complete Order</button>
        </div>
    `;
    htmlBuilder = temp;
  }

  return htmlBuilder;
}

function render() {
  menuSection.innerHTML = getMenuHTML();
  orderSection.innerHTML = getOrderHTML();
}

render();
