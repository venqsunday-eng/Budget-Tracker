/* =========================
   BUDGET TRACKER
========================= */

/* =========================
   EXPENSES
========================= */

const budgetForm = document.getElementById("budgetForm");
const budgetTableBody = document.getElementById("budgetTableBody");
const totalAmount = document.getElementById("totalAmount");

let expenses = [];

try {
    expenses =
        JSON.parse(localStorage.getItem("budgetExpenses")) || [];
} catch (error) {
    console.error("Could not load expenses:", error);
    expenses = [];
}


/* =========================
   DISPLAY EXPENSES
========================= */

function displayExpenses() {

    if (!budgetTableBody) {
        return;
    }

    budgetTableBody.innerHTML = "";

    let total = 0;

    expenses.forEach(function(expense, index) {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>
                ${expense.description}
            </td>

            <td>
                KSh ${Number(expense.amount).toLocaleString()}
            </td>

            <td>
                ${expense.category}
            </td>

            <td>
                ${expense.date}
            </td>

            <td>
                <button
                    class="delete-expense"
                    data-index="${index}"
                    type="button"
                >
                    🗑️ Delete
                </button>
            </td>

        `;

        budgetTableBody.appendChild(row);

        total += Number(expense.amount);
    });


    if (totalAmount) {

        totalAmount.textContent =
            total.toLocaleString();

    }
}


/* =========================
   ADD EXPENSE
========================= */

if (budgetForm) {

    budgetForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const descriptionElement =
                document.getElementById("description");

            const amountElement =
                document.getElementById("amount");

            const categoryElement =
                document.getElementById("category");


            if (
                !descriptionElement ||
                !amountElement ||
                !categoryElement
            ) {

                alert(
                    "Expense form fields are missing."
                );

                return;
            }


            const description =
                descriptionElement.value.trim();

            const amount =
                amountElement.value.trim();

            const category =
                categoryElement.value;


            if (
                description === "" ||
                amount === "" ||
                category === ""
            ) {

                alert(
                    "Please fill in all expense details."
                );

                return;
            }


            const expense = {

                description: description,

                amount: amount,

                category: category,

                date: new Date()
                    .toLocaleDateString()

            };


            expenses.push(expense);


            try {

                localStorage.setItem(
                    "budgetExpenses",
                    JSON.stringify(expenses)
                );

            } catch (error) {

                expenses.pop();

                alert(
                    "Unable to save this expense."
                );

                console.error(error);

                return;
            }


            displayExpenses();

            budgetForm.reset();

        }
    );
}


/* =========================
   DELETE EXPENSE
========================= */

if (budgetTableBody) {

    budgetTableBody.addEventListener(
        "click",
        function(event) {

            const button =
                event.target.closest(
                    ".delete-expense"
                );


            if (!button) {
                return;
            }


            const index =
                Number(button.dataset.index);


            const expense =
                expenses[index];


            if (!expense) {
                return;
            }


            const confirmDelete =
                confirm(
                    `Delete "${expense.description}"?`
                );


            if (!confirmDelete) {
                return;
            }


            expenses.splice(index, 1);


            localStorage.setItem(
                "budgetExpenses",
                JSON.stringify(expenses)
            );


            displayExpenses();

        }
    );
}


/* =========================
   LOAD EXPENSES
========================= */

displayExpenses();


/* =========================
   MARKET
========================= */

const addProductButton =
    document.getElementById("addProductButton");

const productsContainer =
    document.getElementById("productsContainer");

const productImage =
    document.getElementById("productImage");

const imagePreview =
    document.getElementById("imagePreview");

const imageText =
    document.getElementById("imageText");


let selectedImage = "";

let products = [];

try {

    products =
        JSON.parse(
            localStorage.getItem("marketProducts")
        ) || [];

} catch (error) {

    console.error(
        "Could not load market products:",
        error
    );

    products = [];
}


/* =========================
   IMAGE PREVIEW
========================= */

if (productImage) {

    productImage.addEventListener(
        "change",
        function() {

            const file =
                this.files && this.files[0];


            if (!file) {

                selectedImage = "";

                return;
            }


            if (!file.type.startsWith("image/")) {

                alert(
                    "Please choose a valid image file such as PNG, JPG or JPEG."
                );

                this.value = "";

                selectedImage = "";

                return;
            }


            if (file.size > 15 * 1024 * 1024) {

                alert(
                    "This image is too large. Please choose an image below 15MB."
                );

                this.value = "";

                selectedImage = "";

                return;
            }


            const reader =
                new FileReader();


            reader.onload =
                function(event) {

                    const img =
                        new Image();


                    img.onload =
                        function() {

                            const maxSize = 1000;

                            let width =
                                img.width;

                            let height =
                                img.height;


                            if (width > maxSize) {

                                height =
                                    height *
                                    (maxSize / width);

                                width =
                                    maxSize;
                            }


                            if (height > maxSize) {

                                width =
                                    width *
                                    (maxSize / height);

                                height =
                                    maxSize;
                            }


                            const canvas =
                                document.createElement(
                                    "canvas"
                                );


                            canvas.width =
                                Math.max(
                                    1,
                                    Math.round(width)
                                );


                            canvas.height =
                                Math.max(
                                    1,
                                    Math.round(height)
                                );


                            const ctx =
                                canvas.getContext(
                                    "2d"
                                );


                            if (!ctx) {

                                alert(
                                    "Unable to process this image."
                                );

                                selectedImage = "";

                                return;
                            }


                            ctx.drawImage(
                                img,
                                0,
                                0,
                                canvas.width,
                                canvas.height
                            );


                            try {

                                selectedImage =
                                    canvas.toDataURL(
                                        "image/jpeg",
                                        0.70
                                    );

                            } catch (error) {

                                console.error(
                                    "Image compression error:",
                                    error
                                );

                                alert(
                                    "There was a problem processing the image."
                                );

                                selectedImage = "";

                                return;
                            }


                            if (imagePreview) {

                                imagePreview.src =
                                    selectedImage;

                                imagePreview.style.display =
                                    "block";

                                imagePreview.style.maxWidth =
                                    "200px";

                                imagePreview.style.maxHeight =
                                    "200px";

                                imagePreview.style.width =
                                    "auto";

                                imagePreview.style.height =
                                    "auto";
                            }


                            if (imageText) {

                                imageText.style.display =
                                    "none";
                            }

                        };


                    img.onerror =
                        function() {

                            alert(
                                "The image could not be loaded. Please choose another image."
                            );

                            selectedImage = "";

                            if (imagePreview) {

                                imagePreview.src = "";

                                imagePreview.style.display =
                                    "none";
                            }


                            if (imageText) {

                                imageText.style.display =
                                    "block";
                            }

                        };


                    img.src =
                        event.target.result;

                };


            reader.onerror =
                function() {

                    alert(
                        "There was a problem reading the image."
                    );

                    selectedImage = "";

                    productImage.value = "";

                };


            reader.readAsDataURL(file);

        }
    );
}


/* =========================
   DISPLAY MARKET PRODUCTS
========================= */

function displayProducts() {

    if (!productsContainer) {
        return;
    }


    const oldRows =
        productsContainer.querySelectorAll(
            ".saved-product"
        );


    oldRows.forEach(function(row) {

        row.remove();

    });


    products.forEach(function(product, index) {

        const row =
            document.createElement("tr");


        row.className =
            "saved-product";


        row.innerHTML = `

            <td>

                <img
                    src="${product.image}"
                    class="market-product-image"
                    alt="${product.name}"
                >

            </td>


            <td>
                ${product.name}
            </td>


            <td>
                KSh ${Number(
                    product.price
                ).toLocaleString()}
            </td>


            <td>
                ${product.payment}
            </td>


            <td>

                <button
                    class="delete-product"
                    data-index="${index}"
                    type="button"
                >
                    🗑️ Delete
                </button>

            </td>

        `;


        productsContainer.appendChild(row);

    });

}


/* =========================
   ADD PRODUCT
========================= */

if (addProductButton) {

    addProductButton.addEventListener(
        "click",
        function() {

            const nameElement =
                document.getElementById("productName");

            const priceElement =
                document.getElementById("productPrice");

            const paymentElement =
                document.getElementById("paymentNumber");


            if (
                !nameElement ||
                !priceElement ||
                !paymentElement
            ) {

                alert(
                    "Product form fields are missing."
                );

                return;
            }


            const name =
                nameElement.value.trim();

            const price =
                priceElement.value.trim();

            const payment =
                paymentElement.value.trim();


            if (
                selectedImage === "" ||
                name === "" ||
                price === "" ||
                payment === ""
            ) {

                alert(
                    "Please add image, product name, price and payment number."
                );

                return;
            }


            const product = {

                image: selectedImage,

                name: name,

                price: price,

                payment: payment

            };


            products.push(product);


            try {

                localStorage.setItem(
                    "marketProducts",
                    JSON.stringify(products)
                );

            } catch (error) {

                products.pop();

                alert(
                    "Storage is full. Please remove old market products/images and try again."
                );

                console.error(
                    "localStorage error:",
                    error
                );

                return;
            }


            displayProducts();


            if (productImage) {

                productImage.value = "";

            }


            nameElement.value = "";

            priceElement.value = "";

            paymentElement.value = "";

            selectedImage = "";


            if (imagePreview) {

                imagePreview.src = "";

                imagePreview.style.display =
                    "none";

            }


            if (imageText) {

                imageText.style.display =
                    "block";

            }

        }
    );
}


/* =========================
   DELETE MARKET PRODUCT
========================= */

if (productsContainer) {

    productsContainer.addEventListener(
        "click",
        function(event) {

            const button =
                event.target.closest(
                    ".delete-product"
                );


            if (!button) {
                return;
            }


            const index =
                Number(button.dataset.index);


            const product =
                products[index];


            if (!product) {
                return;
            }


            const confirmDelete =
                confirm(
                    `Delete "${product.name}"?`
                );


            if (!confirmDelete) {
                return;
            }


            products.splice(index, 1);


            localStorage.setItem(
                "marketProducts",
                JSON.stringify(products)
            );


            displayProducts();

            displayBusinessProducts();

            updateProductCount();

        }
    );
}


/* =========================
   LOAD MARKET PRODUCTS
========================= */

displayProducts();


/* =========================
   BUSINESS PAGE
========================= */

const productCount =
    document.getElementById("productCount");

const businessProducts =
    document.getElementById("businessProducts");

const businessExpenses =
    document.getElementById("businessExpenses");


/* =========================
   UPDATE PRODUCT COUNT
========================= */

function updateProductCount() {

    if (productCount) {

        productCount.textContent =
            products.length;

    }

}


/* =========================
   DISPLAY BUSINESS PRODUCTS
========================= */

function displayBusinessProducts() {

    if (!businessProducts) {
        return;
    }


    businessProducts.innerHTML = "";


    products.forEach(function(product, index) {

        const card =
            document.createElement("div");


        card.className =
            "business-product";


        card.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <h4>
                ${product.name}
            </h4>

            <p>
                KSh ${Number(
                    product.price
                ).toLocaleString()}
            </p>

            <p>
                📱 ${product.payment}
            </p>

            <button
                class="delete-business-product"
                data-index="${index}"
                type="button"
            >
                🗑️ Delete
            </button>

        `;


        businessProducts.appendChild(card);

    });

}


/* =========================
   DELETE BUSINESS PRODUCT
========================= */

if (businessProducts) {

    businessProducts.addEventListener(
        "click",
        function(event) {

            const button =
                event.target.closest(
                    ".delete-business-product"
                );


            if (!button) {
                return;
            }


            const index =
                Number(button.dataset.index);


            const product =
                products[index];


            if (!product) {
                return;
            }


            const confirmDelete =
                confirm(
                    `Delete "${product.name}"?`
                );


            if (!confirmDelete) {
                return;
            }


            products.splice(index, 1);


            localStorage.setItem(
                "marketProducts",
                JSON.stringify(products)
            );


            displayBusinessProducts();

            displayProducts();

            updateProductCount();

        }
    );
}


/* =========================
   BUSINESS EXPENSES
========================= */

if (businessExpenses) {

    let totalBusinessExpenses = 0;


    expenses.forEach(function(expense) {

        totalBusinessExpenses +=
            Number(expense.amount);

    });


    businessExpenses.textContent =
        totalBusinessExpenses.toLocaleString();

}


/* =========================
   LOAD BUSINESS PAGE
========================= */

displayBusinessProducts();

updateProductCount();

/* ==================================================
   SPENDWISE WEEK 6: JAVASCRIPT BUDGET FOUNDATION
   Variables, data types, prompts, calculations and functions
================================================== */

function calculateBalance(budget, expensesTotal) {
    return budget - expensesTotal;
}

function formatCurrency(amount) {
    return "KSh " + amount.toLocaleString("en-KE", {
        maximumFractionDigits: 2
    });
}

const budgetCalculatorButton = document.getElementById("runBudgetCalculation");
const budgetCalculationResult = document.getElementById("budgetCalculationResult");

if (budgetCalculatorButton && budgetCalculationResult) {
    budgetCalculatorButton.addEventListener("click", function () {
        // Variables store the user's budgeting information.
        const budgetInput = prompt("Enter your monthly budget in KSh:");
        if (budgetInput === null || budgetInput.trim() === "") return;
        let monthlyBudget = Number(budgetInput);
        if (!Number.isFinite(monthlyBudget) || monthlyBudget < 0) {
            alert("Please enter a valid budget amount (zero or more).");
            return;
        }

        const expensesInput = prompt("Enter your total expenses in KSh:");
        if (expensesInput === null || expensesInput.trim() === "") return;
        let totalExpenses = Number(expensesInput);
        if (!Number.isFinite(totalExpenses) || totalExpenses < 0) {
            alert("Please enter a valid expense amount (zero or more).");
            return;
        }

        // A reusable function performs the budget calculation.
        let remainingBalance = calculateBalance(monthlyBudget, totalExpenses);

        // Display clearly labelled results in the browser console.
        console.log("SPENDWISE BUDGET REPORT");
        console.log("-----------------------");
        console.log("Monthly budget:", formatCurrency(monthlyBudget));
        console.log("Total expenses:", formatCurrency(totalExpenses));
        console.log("Remaining balance:", formatCurrency(remainingBalance));

        // Show the result on the dashboard as well.
        budgetCalculationResult.textContent =
            "Monthly budget: " + formatCurrency(monthlyBudget) +
            " | Total expenses: " + formatCurrency(totalExpenses) +
            " | Remaining balance: " + formatCurrency(remainingBalance);

        const summaryAmounts = document.querySelectorAll(".summary-amount");
    const categoryBreakdown = document.getElementById("categoryBreakdown");
    const healthIndicator = document.getElementById("healthIndicator");
    const healthRingValue = document.getElementById("healthRingValue");
    const budgetHealthTitle = document.getElementById("budgetHealthTitle");
    const budgetHealthDescription = document.getElementById("budgetHealthDescription");
        if (summaryAmounts.length >= 3) {
            summaryAmounts[0].textContent = formatCurrency(monthlyBudget);
            summaryAmounts[1].textContent = formatCurrency(totalExpenses);
            summaryAmounts[2].textContent = formatCurrency(remainingBalance);
        }

        if (remainingBalance < 0) {
            console.warn("Warning: Your expenses are higher than your budget.");
        } else {
            console.log("Status: You are within your budget.");
        }
    });
}


/* ==================================================
   SPENDWISE INTERACTIVE DASHBOARD
   Arrays, loops, decisions, DOM updates and events
================================================== */
(function () {
    const budgetForm = document.getElementById("monthlyBudgetForm");
    const budgetInput = document.getElementById("monthlyBudgetInput");
    const expenseForm = document.getElementById("dashboardExpenseForm");
    const expensesBody = document.getElementById("dashboardExpensesBody");
    const result = document.getElementById("budgetCalculationResult");
    const status = document.getElementById("budgetStatus");
    const message = document.getElementById("expenseFormMessage");
    const summaryAmounts = document.querySelectorAll(".summary-amount");

    // Keep the budget between visits using browser storage.
    let monthlyBudget = Number(localStorage.getItem("spendwiseMonthlyBudget")) || 0;
    if (budgetInput && monthlyBudget > 0) budgetInput.value = monthlyBudget;

    function money(value) {
        return "KSh " + Number(value).toLocaleString("en-KE", { maximumFractionDigits: 2 });
    }

    // Loop through the expense array to calculate the total.
    function getExpenseTotal() {
        let total = 0;
        for (let i = 0; i < expenses.length; i++) {
            total += Number(expenses[i].amount) || 0;
        }
        return total;
    }

    // Use conditionals to explain the current budget situation.
    function updateDashboard() {
        const total = getExpenseTotal();
        const remaining = monthlyBudget - total;

        if (summaryAmounts.length >= 3) {
            summaryAmounts[0].textContent = monthlyBudget > 0 ? money(monthlyBudget) : "Not set";
            summaryAmounts[1].textContent = money(total);
            summaryAmounts[2].textContent = monthlyBudget > 0 ? money(remaining) : "—";
        }

        if (result) {
            if (monthlyBudget <= 0) {
                result.textContent = "Please set your monthly budget to calculate your balance.";
            } else if (remaining < 0) {
                result.textContent = "You are over budget by " + money(Math.abs(remaining)) + ". Review your spending.";
            } else if (remaining === 0) {
                result.textContent = "You have used your full monthly budget.";
            } else {
                result.textContent = "You have " + money(remaining) + " remaining from " + money(monthlyBudget) + ".";
            }
        }

        if (status) {
            if (monthlyBudget <= 0) status.textContent = "Set your budget";
            else if (remaining < 0) status.textContent = "Over budget";
            else if (remaining === 0) status.textContent = "Budget used";
            else status.textContent = "Within budget";
        }

        if (healthIndicator) healthIndicator.textContent = monthlyBudget > 0 ? (remaining < 0 ? "Over budget" : "On track") : "Set budget";
        if (healthRingValue) {
            const percent = monthlyBudget > 0 ? Math.min(100, Math.round((total / monthlyBudget) * 100)) : 0;
            healthRingValue.textContent = monthlyBudget > 0 ? percent + "%" : "—";
        }
        if (budgetHealthTitle) {
            budgetHealthTitle.textContent = monthlyBudget <= 0 ? "Set your monthly budget" :
                remaining < 0 ? "You have exceeded your budget" :
                remaining === 0 ? "Your budget is fully used" : "You are within budget";
        }
        if (budgetHealthDescription) {
            budgetHealthDescription.textContent = monthlyBudget > 0 ?
                (remaining < 0 ? "You are over budget by " + money(Math.abs(remaining)) + "." :
                money(remaining) + " remains from your monthly budget.") :
                "Your spending progress will appear here after you set a budget.";
        }

        renderCategoryBreakdown();
        renderDashboardExpenses();
    }

    // Group records by category and build a live category breakdown.
    function renderCategoryBreakdown() {
        if (!categoryBreakdown) return;
        categoryBreakdown.innerHTML = "";
        const totalsByCategory = {};
        for (let i = 0; i < expenses.length; i++) {
            const category = expenses[i].category || "Other";
            totalsByCategory[category] = (totalsByCategory[category] || 0) + (Number(expenses[i].amount) || 0);
        }
        const categories = Object.keys(totalsByCategory);
        if (categories.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty-category-message";
            empty.textContent = "Add expenses to see your category breakdown.";
            categoryBreakdown.appendChild(empty);
            return;
        }
        for (let i = 0; i < categories.length; i++) {
            const category = categories[i];
            const card = document.createElement("article");
            const heading = document.createElement("h3");
            const amount = document.createElement("strong");
            const detail = document.createElement("p");
            const track = document.createElement("div");
            const fill = document.createElement("span");
            const percent = monthlyBudget > 0 ? Math.min(100, (totalsByCategory[category] / monthlyBudget) * 100) : 0;
            card.className = "category-card";
            heading.textContent = category;
            amount.textContent = money(totalsByCategory[category]);
            detail.textContent = monthlyBudget > 0 ? Math.round(percent) + "% of total budget" : "Set a budget to see progress";
            track.className = "progress-track";
            fill.style.width = percent + "%";
            track.appendChild(fill);
            card.append(heading, amount, detail, track);
            categoryBreakdown.appendChild(card);
        }
    }

    // Build each row safely and display every expense record from the array.
    function renderDashboardExpenses() {
        if (!expensesBody) return;
        expensesBody.innerHTML = "";

        if (expenses.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.colSpan = 5;
            cell.textContent = "No expenses yet. Add your first expense above.";
            row.appendChild(cell);
            expensesBody.appendChild(row);
            return;
        }

        for (let i = expenses.length - 1; i >= 0; i--) {
            const expense = expenses[i];
            const row = document.createElement("tr");
            const nameCell = document.createElement("td");
            const categoryCell = document.createElement("td");
            const dateCell = document.createElement("td");
            const amountCell = document.createElement("td");
            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            nameCell.textContent = expense.description;
            categoryCell.textContent = expense.category;
            dateCell.textContent = expense.date;
            amountCell.textContent = money(expense.amount);
            deleteButton.type = "button";
            deleteButton.className = "delete-expense";
            deleteButton.dataset.index = String(i);
            deleteButton.textContent = "Delete";
            actionCell.appendChild(deleteButton);
            row.append(nameCell, categoryCell, dateCell, amountCell, actionCell);
            expensesBody.appendChild(row);
        }
    }

    if (budgetForm) {
        budgetForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const value = Number(budgetInput.value);
            if (!Number.isFinite(value) || value <= 0) {
                result.textContent = "Enter a valid monthly budget greater than zero.";
                return;
            }
            monthlyBudget = value;
            localStorage.setItem("spendwiseMonthlyBudget", String(monthlyBudget));
            updateDashboard();
        });
    }

    if (expenseForm) {
        expenseForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const description = document.getElementById("dashboardExpenseName").value.trim();
            const amount = Number(document.getElementById("dashboardExpenseAmount").value);
            const category = document.getElementById("dashboardExpenseCategory").value;

            if (!description || !Number.isFinite(amount) || amount <= 0 || !category) {
                message.textContent = "Please enter a name, a valid amount and choose a category.";
                return;
            }

            const newExpense = {
                description: description,
                amount: amount,
                category: category,
                date: new Date().toLocaleDateString("en-KE")
            };

            expenses.push(newExpense);
            try {
                localStorage.setItem("budgetExpenses", JSON.stringify(expenses));
            } catch (error) {
                expenses.pop();
                message.textContent = "Could not save this expense. Check your browser storage.";
                console.error("Expense storage error:", error);
                return;
            }

            expenseForm.reset();
            message.textContent = "Expense added successfully.";
            displayExpenses();
            updateDashboard();
        });
    }

    // Event delegation handles delete clicks for dynamically created rows.
    if (expensesBody) {
        expensesBody.addEventListener("click", function (event) {
            const button = event.target.closest(".delete-expense");
            if (!button) return;

            const index = Number(button.dataset.index);
            if (!Number.isInteger(index) || !expenses[index]) return;

            expenses.splice(index, 1);
            localStorage.setItem("budgetExpenses", JSON.stringify(expenses));
            displayExpenses();
            updateDashboard();
            if (message) message.textContent = "Expense deleted.";
        });
    }

    updateDashboard();
})();
