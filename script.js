document.addEventListener("DOMContentLoaded", () => {
  const orderButtons = document.querySelectorAll(".order-now");

  const form = document.getElementById("order-form");
  const numPlatesInput = document.getElementById("num-plates");
  const emailInput = document.getElementById("customer-email");
  const errorMessage = document.getElementById("error-message");
  const orderSummary = document.getElementById("order-summary");

  let currentDish = null;
  let currentPrice = 0;

  // Step 1: Handle "Order Now" clicks
  orderButtons.forEach(button => {
    button.addEventListener("click", () => {
      const menuItem = button.closest(".menu-item");

      if (!menuItem) {
        alert("Error: menu item not found");
        return;
      }

      // Get dish name and price
      const dishName = menuItem.querySelector("h3")?.textContent || "Unknown Dish";
      const paragraphs = menuItem.querySelectorAll("p");
      const priceText = paragraphs.length > 1 ? paragraphs[1].textContent : "cfa 0";
      const priceMatch = priceText.match(/[\d,.]+/);
      const price = priceMatch ? parseFloat(priceMatch[0].replace(',', '')) : NaN;

      if (isNaN(price)) {
        alert("Error: Invalid price format.");
        return;
      }

      // Store for use in form submit
      currentDish = dishName;
      currentPrice = price;

      // Show form below the clicked menu item
      menuItem.appendChild(form);
      form.style.display = "block";

      // Reset previous form values
      numPlatesInput.value = "";
      emailInput.value = "";
      errorMessage.textContent = "";
      orderSummary.textContent = "";
    });
  });

  // Step 2: Handle form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent actual form submission

    const email = emailInput.value.trim();
    const plates = parseInt(numPlatesInput.value.trim(), 10);

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      errorMessage.textContent = "❌ Please enter a valid email address.";
      orderSummary.textContent = "";
      return;
    }

    // Plate number validation
    if (isNaN(plates) || plates <= 0) {
      errorMessage.textContent = "❌ Please enter a valid number of plates.";
      orderSummary.textContent = "";
      return;
    }

    // Total calculation
    const total = currentPrice * plates;

    // Show summary
    errorMessage.textContent = "";
    orderSummary.innerHTML = `
      <p>✅ Order Summary:</p>
      <ul>
        <li><strong>Dish:</strong> ${currentDish}</li>
        <li><strong>Plates:</strong> ${plates}</li>
        <li><strong>Price per plate:</strong> ${currentPrice.toFixed(2)} cfa</li>
        <li><strong>Total:</strong> ${total.toFixed(2)} cfa</li>
        <li><strong>Email:</strong> ${email}</li>
      </ul>
      <p>🎉 Thank you for your order!</p>
    `;
  });
});