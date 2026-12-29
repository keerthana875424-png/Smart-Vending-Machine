# Vendly - Smart Vending Machine Simulator

## 1. Project Description

Vendly is an interactive Smart Vending Machine Simulator developed using HTML, CSS and JavaScript.

The project allows users to browse products, check prices and stock availability, add money to a digital wallet and purchase products using the wallet balance.

It also manages product stock, displays transaction results and tracks sales information automatically.

## 2. Project Objective

The main objective of this project is to create a user-friendly vending machine simulation.

The project focuses on

- Easy product selection
- Digital wallet payment
- Automatic stock management
- Payment validation
- Transaction messages
- Sales tracking
- Data storage using Local Storage

## 3. Technologies Used

### HTML

HTML is used to create the structure of the website.

It includes

- Header and logo
- Product cards
- Checkout section
- Wallet section
- Transaction result
- Machine status
- Footer
- Help and reset popups

### CSS

CSS is used to design the website.

It includes

- Navy blue and white theme
- Product card design
- Button styling
- Hover effects
- Grid and Flexbox layouts
- Responsive design
- Popup styling

### JavaScript

JavaScript is used to make the website interactive.

It handles

- Product selection
- Wallet top-up
- Payment validation
- Product purchase
- Stock reduction
- Sales calculations
- Cancel operation
- Machine reset
- Automatic scrolling

### Local Storage

Local Storage is used to save important data in the browser.

It stores

- Wallet balance
- Product stock
- Successful sales count
- Total sales value

This data remains available after refreshing the page in the same browser.

## 4. Main Features

### Product Display

- Displays product images.
- Displays product names.
- Displays product prices.
- Shows available stock.
- Allows users to select a product.
- Shows Out of Stock when stock becomes zero.

### Product Selection

When a user selects a product

- The selected product button changes.
- The product image appears in Checkout.
- The product name appears.
- The product price appears.
- Available stock is displayed.

Only one product can be selected at a time.

### Digital Wallet

The wallet allows users to manage simulated money.

Features include

- View wallet balance.
- Open the Top up popup.
- Enter a top-up amount.
- Confirm the amount.
- View the updated wallet balance.
- Deduct money after a successful purchase.

### Payment Validation

The user must enter the exact product price to purchase a product.

Example

Product price = ₹20

- Enter ₹10 - Amount is too low.
- Enter ₹20 - Exact payment is ready.
- Enter ₹50 - Enter the exact product price.

The Buy with wallet button is enabled when the entered amount matches the product price and the wallet has enough balance.

### Stock Management

After a successful purchase, the product stock decreases by 1.

Example

- Starting stock = 5
- First purchase = 4
- Second purchase = 3

When stock reaches 0, the button changes to Out of Stock and becomes disabled.

### Transaction Result

The result section displays messages based on user actions.

Examples

- Ready when you are
- Choose a product first
- Product dispensed successfully
- Purchase cancelled

The page automatically scrolls to the result section after a successful purchase or cancellation.

### Cancel

The Cancel button clears the selected product and entered payment amount.

The wallet balance remains unchanged when the user cancels before purchasing.

### Machine Status

The Machine Status section displays

- Successful Sales
- Total Sales Value

Successful Sales increases by 1 after each successful purchase.

Total Sales Value increases based on the product price.

### Help

The Help button opens a popup with instructions on how to use Vendly.

### Reset Machine

The Reset Machine button opens a confirmation popup.

When the user confirms reset

- Product stock returns to its starting values.
- Wallet balance returns to its starting amount.
- Successful sales become 0.
- Total sales value becomes 0.
- Checkout returns to its default state.

The Close button dismisses the popup without resetting the machine.

## 5. Project Structure

```text
Vendly/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── Asset/
    ├── apple.png
    ├── chips.png
    ├── water.png
    ├── chocolate.png
    ├── biscuit.png
    ├── lemon.png
    ├── popcorn.png
    ├── pepsi.png
    ├── drink.png
    ├── donut.png
    ├── bar.png
    ├── lollipop.png
    └── vending logo.png
```

## 6. How the Project Works

1. Open the Vendly website.
2. View the available products.
3. Select a product.
4. Check the product details in Checkout.
5. Check the wallet balance.
6. Click Top up if the wallet balance is low.
7. Enter the exact product price.
8. Click Buy with wallet.
9. View the successful purchase message.
10. Check the updated stock and sales details.

## 7. JavaScript Concepts Used

### Variables

Variables store information such as the selected product ID, product price and wallet balance.

### Functions

Functions perform different tasks in the project.

Examples

- `updateWalletPayment()` - Checks the payment amount and wallet balance.
- `buyProduct()` - Processes a successful purchase.
- `cancelAndRefund()` - Clears the current selection and checkout.
- `resetMachine()` - Restores the initial machine settings.

### Conditional Statements

If and else statements are used to check conditions.

Examples

- Is a product selected?
- Is the wallet balance enough?
- Does the entered amount match the price?
- Is the product out of stock?

### Loops

Loops are used to work with multiple product cards and buttons.

### DOM Manipulation

JavaScript updates HTML elements dynamically.

Examples

- Changing product names in Checkout
- Updating wallet balance
- Changing stock numbers
- Displaying result messages

### Event Listeners

Event listeners run code when users interact with the website.

Examples

- Select button click
- Buy button click
- Top up button click
- Cancel button click
- Reset button click

### Objects

Objects are used to store product stock information.

### Local Storage

Local Storage saves data in the browser so that wallet balance, stock and sales values can remain available after refreshing the page.

## 8. How to Run Locally

1. Download or copy the project files.
2. Open the Vendly project folder.
3. Make sure the Asset folder is inside the project folder.
4. Open `index.html` in a browser.
5. Select a product.
6. Top up the wallet if required.
7. Enter the exact product price.
8. Click Buy with wallet.

## 9. Browser Requirements

The project can run in modern browsers such as

- Google Chrome
- Microsoft Edge
- Mozilla Firefox

## 10. Hosting

This project can be hosted using GitHub Pages.

The project uses HTML, CSS and JavaScript and does not require a backend server.

Upload the project files and Asset folder to a GitHub repository and configure GitHub Pages to publish the website.

## 11. Project Limitations

- This project is a vending machine simulation.
- The wallet uses simulated money.
- No real payment gateway is connected.
- Data is stored in the current browser.
- Data is not shared between different devices.
- Clearing browser storage may remove saved data.

## 12. Future Improvements

- Add more products.
- Add a login system.
- Connect a database.
- Add purchase history.
- Create an admin dashboard.
- Add real-time stock monitoring.

## 13. Conclusion

Vendly is a Smart Vending Machine Simulator that demonstrates the practical use of HTML, CSS and JavaScript.

The project combines product selection, wallet payments, stock management, sales tracking and Local Storage to create an interactive vending machine experience.

## 14. Developer Details

- **Developer Name:** Keerthana.S
- **Project Name:** Vendly
- **Project Type:** Smart Vending Machine Simulator
- **Technologies:** HTML, CSS and JavaScript
- **Storage:** Local Storage