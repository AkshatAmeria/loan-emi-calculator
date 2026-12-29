# Loan EMI Calculator

A small React app that calculates the monthly EMI and total interest for a loan.

## Features

- Inputs for loan amount, yearly interest rate and tenure
- A clear error message under any invalid field
- Monthly EMI, total interest and total payment, updated as you type
- Pie chart of principal and interest, with details on hover
- Works on mobile and laptop screens

## Run it

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Then open the address shown in the terminal, usually http://localhost:5173.

| Command         | What it does               |
| --------------- | -------------------------- |
| `npm run dev`   | Start the app locally      |
| `npm test`      | Run the tests              |
| `npm run build` | Create a production build  |

## Add your logo

Save your image as `public/logo.png`. It replaces the placeholder at the top of the page.

## Formula

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

`P` is the loan amount, `r` is the monthly interest rate (yearly rate ÷ 12 ÷ 100) and `n` is the number of months.
At 0% interest, the EMI is simply `P / n`.

## Allowed values

| Field         | Range                   |
| ------------- | ----------------------- |
| Loan amount   | ₹1,000 to ₹10,00,00,000 |
| Interest rate | 0% to 50% per year      |
| Tenure        | 1 to 30 whole years     |

## Project structure

```
src/
  App.jsx                 Page layout: logo and calculator
  components/
    EmiCalculator.jsx     Holds the state and connects everything
    InputField.jsx        Label, input and error message
    EmiResult.jsx         Shows the results
    PaymentChart.jsx      Pie chart of principal and interest
    Logo.jsx              Logo, or a placeholder until one is added
  utils/
    calculateEmi.js       The EMI formula
    validateLoan.js       Input validation rules
    formatCurrency.js     Formats numbers as rupees
```
