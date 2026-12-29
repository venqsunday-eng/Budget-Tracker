# Budget Tracker — SpendWise Dashboard Shell

A responsive personal finance dashboard built with HTML5, CSS3 and JavaScript. This project continues the existing Budget Tracker and lets users manage a monthly budget and multiple expense records.

## Main dashboard (index.html)

The SpendWise dashboard shell contains:
- **Sidebar navigation:** links to Overview, Transactions, Market and Business.
- **Header:** dashboard title, short description, add-expense link and account profile.
- **Monthly summary:** planned budget, total spent and remaining balance.
- **Six category cards:** Food & Groceries, Transport, Rent, Entertainment, Savings and Utilities. Each card shows a realistic KSh amount, allocation and progress indicator.
- **Budget health and quick access:** a visual monthly status summary and links to existing project sections.

The dashboard summary, category breakdown and budget health are updated from the user's saved budget and expense records.

## CSS Grid and Flexbox

- **CSS Grid** creates the overall two-column page layout (sidebar and main content), the three summary cards, category card grid and lower dashboard panels.
- **Flexbox** arranges the sidebar navigation, header actions, summary card details, category card content and quick links.
- The dashboard does not use absolute positioning for its page layout.

## Theme and typography

The :root selector defines reusable CSS custom properties for brand, accent, surface, background, text, muted text, borders and shadows. Poppins is used for headings and DM Sans for body text.

A prefers-color-scheme: dark media query overrides only the root theme variables to provide a dark appearance when the visitor's device requests it.

## Responsive layout and micro-interactions

Below 768px, the dashboard becomes a single-column layout and the category cards stack vertically. Dashboard cards support keyboard focus and hover states with transform and box-shadow transitions lasting 200ms.

Use the browser's DevTools Device Toolbar to test the layout at mobile and tablet widths.

## Existing project sections

- **table.html — Transactions:** existing expense form, expense table and total.
- **market.html — Market:** existing product and price management page.
- **business.html — Business:** existing business summary and product information.
- **script.js:** existing JavaScript for expense and product records, totals, image previews and browser local storage. The SpendWise dashboard now includes live budget and expense management alongside the existing project pages.

## How to run

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open index.html in a browser, or use the VS Code Live Server extension.
4. Use the sidebar links to visit the existing project sections.

## What I built

I rebuilt the Home page as the SpendWise Dashboard Shell while keeping the existing Budget Tracker pages and JavaScript functionality. I used CSS Grid for the main dashboard structure and Flexbox for arranging the content inside its sections. I created a reusable theme with CSS variables, added six realistic financial category cards, included responsive styling for screens below 768px, and added keyboard-focus and hover micro-interactions. I also added a dark theme using root variable overrides.

## Technologies

- HTML5
- CSS3 (Grid, Flexbox, custom properties, media queries and transitions)
- Google Fonts (Poppins and DM Sans)
- Existing JavaScript and browser Local Storage for the other project pages


## Week 6 — JavaScript Foundation

The SpendWise dashboard now includes an interactive budget and expense tracker.

### What SpendWise does
SpendWise is a personal budget tracker. The dashboard presents a monthly financial overview, spending categories and links to the existing Transactions, Market and Business pages. Users can save a monthly budget, add and delete expense records, and see the remaining balance update automatically.

### JavaScript concepts implemented
- **Variables:** `let` stores the monthly budget, total expenses and remaining balance. `const` stores DOM elements and references that are not reassigned.
- **Data types:** the calculator works with numeric values and text strings for labels and formatted results.
- **User input:** JavaScript `prompt()` asks the user to enter a budget and total expenses. `Number()` converts the entered text into numbers, and validation rejects invalid or negative amounts.
- **Calculations:** the remaining balance is calculated by subtracting total expenses from the monthly budget.
- **Functions:** `calculateBalance()` performs the subtraction and can be reused. `formatCurrency()` formats amounts as Kenyan shillings.
- **Events and output:** a button click starts the calculation. The labelled report is displayed in the browser console and on the dashboard. The three summary amounts are updated with the entered values.

### How to test the JavaScript calculator
1. Open `index.html` in a browser (or use VS Code Live Server).
2. Open Developer Tools with **F12**, then select the **Console** tab.
3. Click **Calculate my balance**.
4. Enter a monthly budget, for example `40000`, then enter expenses, for example `12000`.
5. Confirm that the console and dashboard show a remaining balance of **KSh 28,000**.
6. Try invalid text, a negative number, and expenses greater than the budget to test validation and the overspending warning.

The dashboard and Transactions page share the same expense records; the existing Market and Business page functionality is retained.


## Interactive SpendWise — Make SpendWise Interactive

This week's update turns the dashboard from a mostly static preview into an interactive budget tracker. Users can set a monthly budget, add multiple expense records, review them on the dashboard, and delete records. The existing Transactions, Market and Business pages are retained.

### Improvements made
- Added a monthly budget form and saved the budget in browser Local Storage.
- Added an expense form with name, amount and category fields.
- Added a live expense list on the dashboard with a delete action for each record.
- Updated the monthly budget, total spent and remaining balance cards from the saved data.
- Added clear budget feedback for within-budget, fully-used and over-budget situations.
- Kept expense records in the shared `expenses` array and saved them in Local Storage so they remain after a page refresh.

### How conditionals are used
The dashboard uses `if / else if / else` statements to validate form entries and decide whether the user is within budget, has used the full budget, or has spent more than the available budget. Invalid or incomplete expense details are rejected with a helpful message.

### How arrays store data
Expense records are stored as objects inside the `expenses` array. Each object contains a description, amount, category and date. New records are added with `push()`, and deleted records are removed with `splice()`. The same array is shared with the existing Transactions page.

### How loops process records
A `for` loop calculates the total of all expense amounts. Another loop creates a table row for each stored expense record, so the page can display any number of expenses without writing separate code for each one.

### How the DOM is updated
JavaScript selects dashboard elements using `getElementById()` and `querySelectorAll()`. It updates the summary card text, budget status, feedback messages and expense table. Table rows and cells are created with `document.createElement()`; user-provided text is inserted with `textContent`.

### How user interactions are handled
- The monthly budget form listens for the `submit` event and saves the budget.
- The expense form listens for the `submit` event, validates the fields, adds a record to the array and refreshes the dashboard.
- The expense table uses a `click` event listener with event delegation to handle delete buttons, including buttons created dynamically.

### Challenges and solutions
- **Keeping records after refresh:** saved the expense array and monthly budget in Local Storage using `JSON.stringify()` and `JSON.parse()`.
- **Updating dynamically-created delete buttons:** used event delegation on the expense table body instead of attaching a separate listener to every row.
- **Avoiding incorrect totals:** used numeric conversion and validation before accepting amounts, then recalculated the total from the full array after each change.
- **Keeping existing pages working:** reused the existing `expenses` array and retained the original transaction, market and business functionality.

### How to test
1. Open `index.html` in a browser or with VS Code Live Server.
2. Enter a monthly budget (for example, `40000`) and click **Save budget**.
3. Add an expense (for example, Lunch, `500`, Food). Add two or more expenses to test multiple records.
4. Confirm that Total Spent and Remaining update and that the expense appears in Recent Expenses.
5. Delete an expense and confirm that the totals update.
6. Refresh the page and confirm that the budget and expense records remain.
7. Add expenses whose total exceeds the budget and confirm that the dashboard displays the over-budget warning.
8. Open `table.html` and confirm the same expense records appear in Transactions.


### Live category breakdown and budget health
The dashboard groups saved expense records by category and builds category cards dynamically. The budget health panel also updates its percentage, status and remaining amount whenever an expense is added or deleted.

## Public preview — GitHub Pages

The current project can also be previewed through GitHub Pages:

- **Home dashboard:** https://venqsunday-eng.github.io/Budget-Tracker/
- **Transactions:** https://venqsunday-eng.github.io/Budget-Tracker/table.html
- **Market:** https://venqsunday-eng.github.io/Budget-Tracker/market.html
- **Business:** https://venqsunday-eng.github.io/Budget-Tracker/business.html

The Market and Business pages use browser Local Storage. Add a product and select its image on the Market page, then open the Business page in the same browser to see the saved product card.

## Netlify deployment status

Netlify deployment is not yet completed. Netlify currently requests SMS phone verification before sign-in, and that verification step is not available at this time. No Netlify live URL is being claimed. The GitHub Pages links above are an alternative public preview and do not replace the assignment's Netlify deployment requirement.
