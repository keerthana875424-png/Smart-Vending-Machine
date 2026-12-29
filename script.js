// Track whether a purchase has finished.
let purchaseComplete = false;

// Store the selected product and its price.
let selectedProductId = null;
let selectedPrice = 0;

// Default wallet balance
const startingWalletBalance = 100;

// Load saved wallet balance
let walletBalance = Number(
  localStorage.getItem("walletBalance") ?? startingWalletBalance
);


// Get wallet elements.
const walletBalanceText = document.getElementById("wallet-balance");
const topupInput = document.getElementById("topup-amount");
const topupMessage = document.getElementById("topup-message");
const buyButton = document.getElementById("buy-button");

// Show the wallet amount.
walletBalanceText.textContent = walletBalance;


// Read starting stock from product cards.
const productStock = {};

for (const card of document.querySelectorAll(".product-card")) {
  const stockBadge = card.querySelector(".stock-badge");

  if (stockBadge) {
    productStock[Number(card.dataset.productId)] =
      Number(stockBadge.textContent.replace("STOCK:", "").trim());
  }
}

// Keep a copy of the starting stock for Reset.
const startingStock = { ...productStock };

// load saved stock after refresh
const savedStock=JSON.parse(localStorage.getItem("productStock"));

if (savedStock){
  for (const card of document.querySelectorAll(".product-card")){
    const id=Number(card.dataset.productId);

    if(savedStock[id] !== undefined){
      productStock[id] = savedStock[id];

      card.querySelector(".stock-badge").textContent=`STOCK: ${productStock[id]}`;

      const button=card.querySelector("button");
      button.disabled=productStock[id]===0;
      button.textContent=button.disabled ? "Out of Stock" : "Select";
    }
  }
}


// Load saved sales values.
const savedSalesCount = localStorage.getItem("salesCount");
const savedSalesTotal = localStorage.getItem("salesTotal");

document.getElementById("sales-count").textContent =
  savedSalesCount === null ? "0" : savedSalesCount;

document.getElementById("sales-total").textContent =
  savedSalesTotal === null ? "0" : savedSalesTotal;


// Updates the payment status.
function updateWalletPayment() {
  const productPrice = document.getElementById("wallet-product-price");
  const amountStatus = document.getElementById("wallet-amount-status");
  const payInput = document.getElementById("pay-amount");
  const payAmount = Number(payInput.value);

  // Keep Buy disabled until payment is valid.
  buyButton.disabled = true;

  // No product selected.
  if (selectedProductId === null) {
    productPrice.textContent = "₹0";
    amountStatus.textContent = "Select a product";
    return;
  }

  productPrice.textContent = `₹${selectedPrice}`;

  // Wallet balance is insufficient.
  if (walletBalance < selectedPrice) {
    amountStatus.textContent =
      `Wallet needs ₹${selectedPrice - walletBalance} more`;
    return;
  }

  // Amount box is empty.
  if (payInput.value === "") {
    amountStatus.textContent = "Enter product price";
    return;
  }

  // Entered amount is too low.
  if (payAmount < selectedPrice) {
    amountStatus.textContent =
      `Amount too low. Add ₹${selectedPrice - payAmount} more.`;
    return;
  }

  // Entered amount is too high.
  if (payAmount > selectedPrice) {
    amountStatus.textContent =
      `Amount too high. Enter ₹${selectedPrice} exactly.`;
    return;
  }

  // Exact amount entered.
  amountStatus.textContent = "Exact payment. Ready to buy.";
  buyButton.disabled = false;
}

  
document.getElementById("pay-amount")
.addEventListener("input", function () {
  updateWalletPayment();
});

// Open the popup
const topupDialog = document.getElementById("topup-dialog");

document.getElementById("open-topup-button")
  .addEventListener("click", function () {
    topupDialog.showModal();
    topupInput.focus();
  });

// Close the popup
document.getElementById("close-topup")
  .addEventListener("click", function () {
    topupDialog.close();
  });

// Confirm and add money
document.getElementById("topup-button")
  .addEventListener("click", function () {
    const amount = Number(topupInput.value);
    const popupMessage = document.getElementById("popup-message");

    if (!Number.isFinite(amount) || amount <= 0) {
      popupMessage.textContent = "Enter a valid amount.";
      return;
    }

    // Add money to the wallet
    console.log("Confirm clicked");
    walletBalance += amount;

    // Save and display the new balance
    localStorage.setItem("walletBalance", walletBalance);
    walletBalanceText.textContent = walletBalance;

    topupMessage.textContent =
      `₹${amount} added successfully. Balance: ₹${walletBalance}`;

    topupInput.value = "";
    popupMessage.textContent = "";
    topupDialog.close();

    updateWalletPayment();
  });

// Select a product and show it in Checkout.
const selectButtons = document.querySelectorAll(
  ".product-card button"
);

for (const button of selectButtons) {
  button.addEventListener("click", function () {
    const currentCard = button.closest(".product-card");

    // Show the selected product and hide the empty message.
    document.getElementById("empty-order").hidden = true;
    document.getElementById("selected-order").hidden = false;

    // Reset the result box to its normal state.
    const resultBox = document.getElementById("result");

    resultBox.classList.remove(
      "warning",
      "needs-more",
      "success",
      "cancelled"
    );

    document.getElementById("result-icon").textContent = "✳";
    document.getElementById("result-message").textContent =
      "Ready when you are";
    document.getElementById("change-details").textContent =
      "Your last transaction will appear here.";

    const resultStatus = document.getElementById("result-status");
    if (resultStatus) resultStatus.textContent = "";

    // Show the selected product photo.
    const productImage = currentCard.querySelector(".product-image img");
    const selectedImage = document.getElementById("selected-image");

    selectedImage.src = productImage.src;
    selectedImage.alt = productImage.alt;
    selectedImage.hidden = false;

    // Show the product stock.
    const stockBadge = currentCard.querySelector(".stock-badge");
    const stockCount = stockBadge.textContent
      .replace("STOCK:", "")
      .trim();

    document.getElementById("stock-note").hidden = false;
    document.getElementById("selected-stock").textContent = stockCount;

    // Clear the selected look from other products.
    for (const otherButton of selectButtons) {
      otherButton.classList.remove("selected");

      if (!otherButton.disabled) {
        otherButton.textContent = "Select";
      }
    }

    // Mark this product as selected.
    button.classList.add("selected");
    button.textContent = "Selected";

    // Save this product's ID, price, and name.
    selectedProductId = Number(currentCard.dataset.productId);
    selectedPrice = Number(button.dataset.price);

    document.getElementById("selected-name").textContent =
      button.dataset.name;
    document.getElementById("selected-price").textContent =
      `₹${selectedPrice}`;

    // Update the wallet payment information.
    updateWalletPayment();

    purchaseComplete = false;
  });
}


// Buy the selected product with the wallet.
function buyProduct() {
  const resultBox = document.getElementById("result");
  const resultIcon = document.getElementById("result-icon");
  const message = document.getElementById("result-message");
  const details = document.getElementById("change-details");
  const resultStatus = document.getElementById("result-status");

  resultBox.classList.remove(
    "warning",
    "needs-more",
    "success",
    "cancelled"
  );

  // Ask the customer to select a product first.
  if (selectedProductId === null) {
    resultBox.classList.add("warning");
    resultIcon.textContent = "!";
    message.textContent = "Choose a product first.";
    details.textContent = "Select an available item to continue.";

    if (resultStatus) resultStatus.textContent = "";
    return;
  }

  // Check the entered payment amount
const payAmount = Number(
  document.getElementById("pay-amount").value
);

if (payAmount !== selectedPrice || walletBalance < selectedPrice) {
  updateWalletPayment();
  return;
}

  const productName =
    document.getElementById("selected-name").textContent;

  // Deduct the product price from the wallet.
  walletBalance -= selectedPrice;
  localStorage.setItem("walletBalance", walletBalance);
  walletBalanceText.textContent = walletBalance;

  // Reduce the selected product's stock.
  const selectedCard = document.querySelector(
    `.product-card[data-product-id="${selectedProductId}"]`
  );

  const selectedButton = selectedCard.querySelector("button");

  productStock[selectedProductId] -= 1;
  localStorage.setItem("productStock", JSON.stringify(productStock));
  const remainingStock = productStock[selectedProductId];

  selectedCard.querySelector(".stock-badge").textContent =
    `STOCK: ${remainingStock}`;

  document.getElementById("selected-stock").textContent =
    remainingStock;

  // Disable the product if stock reaches zero.
  if (remainingStock === 0) {
    selectedButton.disabled = true;
    selectedButton.classList.remove("selected");
    selectedButton.textContent = "Out of Stock";
  }

  // Add one to successful sales.
  const salesCount = document.getElementById("sales-count");
  salesCount.textContent = Number(salesCount.textContent) + 1;
  localStorage.setItem("salesCount", salesCount.textContent);

  // Add the product price to total sales.
  const salesTotal = document.getElementById("sales-total");
  salesTotal.textContent =
    Number(salesTotal.textContent) + selectedPrice;

  localStorage.setItem("salesTotal", salesTotal.textContent);

  // Show the successful purchase in the existing result box.
  resultBox.classList.add("success");
  resultIcon.textContent = "✓";
  message.textContent = `${productName} dispensed — Enjoy!`;
  details.textContent ="";

  if (resultStatus) resultStatus.textContent = "EXACT PAYMENT";

  purchaseComplete = true;

   // Clear the previous top-up message after purchase
topupMessage.textContent = "";

   // Clear the selected product
selectedProductId = null;
selectedPrice = 0;

// Show the default Checkout view
document.getElementById("selected-order").hidden = true;
document.getElementById("empty-order").hidden = false;

// Clear the product image and details
document.getElementById("selected-image").hidden = true;
document.getElementById("selected-name").textContent = "";
document.getElementById("selected-price").textContent = "₹0";
document.getElementById("selected-stock").textContent = "";
document.getElementById("stock-note").hidden = true;

// Clear the entered payment amount
document.getElementById("pay-amount").value = "";

// Reset product button styles
for (const button of selectButtons) {
  button.classList.remove("selected");

  if (!button.disabled) {
    button.textContent = "Select";
  }
}

// Disable Buy and reset payment status
updateWalletPayment();

// Scroll to the result after a successful purchase
document.getElementById("result").scrollIntoView({
  behavior: "smooth",
  block: "center"
});
}

// Connect the Buy button.
buyButton.addEventListener("click", buyProduct);


// Cancel the selected order.
// The wallet balance stays in the wallet.
function cancelAndRefund() {
  const resultBox = document.getElementById("result");

  if (selectedProductId === null) {
    resultBox.classList.remove("cancelled", "success", "needs-more");
    resultBox.classList.add("warning");

    document.getElementById("result-icon").textContent = "!";
    document.getElementById("result-message").textContent =
      "Choose a product first.";
        document.getElementById("change-details").textContent =
    "Select an available item to continue.";

    // No change-details update here, as requested.
    return;
  }

  // Clear the selected product.
  selectedProductId = null;
  selectedPrice = 0;

  document.getElementById("selected-order").hidden = true;
  document.getElementById("empty-order").hidden = false;

  document.getElementById("selected-image").src = "";
  document.getElementById("selected-image").hidden = true;
  document.getElementById("selected-name").textContent = "";
  document.getElementById("selected-price").textContent = "₹0";
  document.getElementById("selected-stock").textContent = "";
  document.getElementById("stock-note").hidden = true;

  // Return product buttons to their normal state.
  for (const button of selectButtons) {
    button.classList.remove("selected");

    if (!button.disabled) {
      button.textContent = "Select";
    }
  }

  topupMessage.textContent = "";

  // Show the cancel state. Keep change-details unchanged.
  resultBox.classList.remove("warning", "needs-more", "success");
  resultBox.classList.add("cancelled");

  document.getElementById("result-icon").textContent = "↶";
  document.getElementById("result-message").textContent =
    "Purchase cancelled";
    document.getElementById("change-details").textContent = "";

  const resultStatus = document.getElementById("result-status");
  if (resultStatus) resultStatus.textContent = "";

  purchaseComplete = false;
  updateWalletPayment();
}

document.getElementById("cancel-button")
  .addEventListener("click", function () {

    // Run the cancel function
    cancelAndRefund();

    // Scroll to the result box
    document.getElementById("result").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  });


// Reset stock, wallet, sales, and result.
function resetMachine() {
  // Restore starting stock.
  for (const productId in startingStock) {
    productStock[productId] = startingStock[productId];

    const card = document.querySelector(
      `.product-card[data-product-id="${productId}"]`
    );

    card.querySelector(".stock-badge").textContent =
      `STOCK: ${startingStock[productId]}`;

    const button = card.querySelector("button");
    button.disabled = startingStock[productId] === 0;
    button.textContent = button.disabled ? "Out of Stock" : "Select";
    button.classList.remove("selected");
  }

  // Clear selection.
  selectedProductId = null;
  selectedPrice = 0;
  purchaseComplete = false;

  // Clear wallet and sales values.
  localStorage.removeItem("salesCount");
  localStorage.removeItem("salesTotal");

  document.getElementById("sales-count").textContent = "0";
  document.getElementById("sales-total").textContent = "0";

  // Restore the starting wallet balance
walletBalance = startingWalletBalance;

// Save the restored balance
localStorage.setItem("walletBalance", walletBalance);

// Display the restored balance
walletBalanceText.textContent = walletBalance;

  // Show the empty Checkout view.
  document.getElementById("selected-order").hidden = true;
  document.getElementById("empty-order").hidden = false;

  document.getElementById("selected-image").src = "";
  document.getElementById("selected-image").hidden = true;
  document.getElementById("selected-name").textContent = "";
  document.getElementById("selected-price").textContent = "₹0";
  document.getElementById("selected-stock").textContent = "";
  document.getElementById("stock-note").hidden = true;

  topupInput.value = "";
  topupMessage.textContent = "";

  // Reset the result box.
  const resultBox = document.getElementById("result");

  resultBox.classList.remove(
    "warning",
    "needs-more",
    "success",
    "cancelled"
  );

  document.getElementById("result-icon").textContent = "✳";
  document.getElementById("result-message").textContent =
    "Ready when you are";
  document.getElementById("change-details").textContent =
    "Your last transaction will appear here.";

  const resultStatus = document.getElementById("result-status");
  if (resultStatus) resultStatus.textContent = "";

  updateWalletPayment();
}

// Open the confirmation popup
const resetDialog = document.getElementById("reset-dialog");

document.getElementById("reset-button")
  .addEventListener("click", function () {
    resetDialog.showModal();
  });

// Reset only after confirmation
document.getElementById("confirm-reset")
  .addEventListener("click", function () {
    resetMachine();
    resetDialog.close();
  });

// Close the popup
document.getElementById("close-reset")
  .addEventListener("click", function () {
    resetDialog.close();
  });


// Open and close the Help dialog.
const helpDialog = document.getElementById("help-dialog");

document.getElementById("help-button").addEventListener("click", function () {
  helpDialog.showModal();
});

document.getElementById("close-help").addEventListener("click", function () {
  helpDialog.close();
});