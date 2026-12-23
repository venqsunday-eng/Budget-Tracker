# Budget Tracker — SpendWise Dashboard Shell

A responsive personal finance dashboard built with HTML5 and CSS3. This project continues the existing Budget Tracker and uses realistic static financial information to demonstrate a modern dashboard layout.

## Main dashboard (index.html)

The SpendWise dashboard shell contains:
- **Sidebar navigation:** links to Overview, Transactions, Market and Business.
- **Header:** dashboard title, short description, add-expense link and account profile.
- **Monthly summary:** planned budget, total spent and remaining balance.
- **Six category cards:** Food & Groceries, Transport, Rent, Entertainment, Savings and Utilities. Each card shows a realistic KSh amount, allocation and progress indicator.
- **Budget health and quick access:** a visual monthly status summary and links to existing project sections.

The dashboard figures are static sample content for the layout assignment. They are not connected to live financial records.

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
- **script.js:** existing JavaScript for expense and product records, totals, image previews and browser local storage. The SpendWise dashboard shell itself uses static sample figures and does not add new functionality.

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
