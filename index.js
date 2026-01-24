import { menuArray } from "./data.js";

const menuSection = document.getElementById("menu-section");
const orderSection = document.getElementById("order-section");
const nameInput = document.getElementById("name");
const cardInput = document.getElementById("card");
const cvvInput = document.getElementById("cvv");

document.addEventListener("click", (e) => {
  e.preventDefault();
  if (e.target.dataset.add) {
    handleAddClick(e.target.dataset.add);
  } else if (e.target.dataset.remove) {
    handleRemoveClick(e.target.dataset.remove);
  } else if (
    e.target.id === "complete-order" ||
    e.target.id === "close-modal"
  ) {
    hideModal();
  } else if (
    e.target.id === "pay-btn" &&
    nameInput.value &&
    cardInput.value &&
    cvvInput.value
  ) {
    nameInput.value = "";
    cardInput.value = "";
    cvvInput.value = "";
    hideModal();
    renderThankYouMessage();
    resetMenu();
  }
});

function resetMenu() {
  for (let index = 0; index < menuArray.length; index++) {
    menuArray[index].total = 0;
    menuArray[index].quantity = 0;
  }
}

function renderThankYouMessage() {
  orderSection.innerHTML = `
        <div class="thanks-container">
          <p class="thanks-msg">
            Thank you!! Your order is on its way!
          </p>
        </div>
    `;
}

function hideModal() {
  document.getElementById("modal-section").classList.toggle("hide");
}

function handleAddClick(id) {
  const menuObj = menuArray.filter((menu) => menu.id.toString() === id)[0];
  menuObj.total += menuObj.price;
  menuObj.quantity++;
  renderOrder();
}

function handleRemoveClick(id) {
  const menuObj = menuArray.filter((menu) => menu.id.toString() === id)[0];
  menuObj.total -= menuObj.price;
  menuObj.quantity--;
  renderOrder();
}

function getMenuHTML() {
  let htmlBuilder = "";

  menuArray.forEach((menu) => {
    const { name, ingredients, id, price, emoji } = menu;
    const listOfIngredients = ingredients.join(", ");
    htmlBuilder += `
        <div class="menu-container">
          <span class="menu-emoji">${emoji}</span>
          <div class="menu-details">
            <h2 class="menu-name">${name}</h2>
            <p class="menu-ingredients">${listOfIngredients}</p>
            <p class="menu-price">$${price}</p>
          </div>
          <i class="fa-solid fa-plus" data-add=${id}></i>
        </div>
        `;
  });

  return htmlBuilder;
}

function getOrderHTML() {
  let htmlBuilder = "";
  let totalPrice = 0;
  menuArray.forEach((menu) => {
    const { name, total, quantity, id } = menu;
    if (total !== 0) {
      htmlBuilder += `
            <div class="order-container">
                <h3 class="order-name">${name} - ${quantity} </h3>
                <p class="order-remove" data-remove=${id}>remove</p>
                <p class="order-price">$${total}</p>
            </div>
        `;
    }
    totalPrice += total;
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
          <button class="complete-btn" id="complete-order">Complete Order</button>
        </div>
        
    `;
    htmlBuilder = temp;
  }

  return htmlBuilder;
}

function renderOrder() {
  orderSection.innerHTML = getOrderHTML();
}

function renderMenu() {
  menuSection.innerHTML = getMenuHTML();
}

renderMenu();
