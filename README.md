# Little Lemon – Table Booking Web App

Meta Front-End Developer Capstone project. A responsive React web app for
**Little Lemon**, a family-owned Mediterranean restaurant in Chicago, that
lets customers reserve a table online.

## Features

- **Home page**: hero banner, weekly specials, testimonials and about section
- **Table booking form** with:
  - date, time, number of diners (1–10), occasion and seating preference
  - customer name, email and optional special requests
  - available times that update when the date changes (`useReducer`)
  - client-side validation with clear error messages (past dates, unavailable
    times, invalid email and out-of-range diners), plus HTML5 attributes
  - submit button disabled until the form is valid
- **Confirmation page** summarising the booking. It also handles the case
  where the page is opened without a booking.
- **404 page** for unknown routes
- **Accessibility**: semantic landmarks (`header`, `nav`, `main`, `footer`),
  skip link, labelled fields, `fieldset`/`legend`, `aria-invalid`,
  `aria-describedby`, `role="alert"` error messages, an accessible mobile
  menu toggle, and visible focus styles
- **Responsive design**: mobile-first layout with a hamburger menu below 768px
- **Brand styling**: Little Lemon colours (#495E57, #F4CE14, #EE9972,
  #FBDABB) with the Markazi Text and Karla fonts

## Tech stack

React 18, React Router 6, Create React App (react-scripts), Jest and
React Testing Library.

## Getting started

Prerequisites: [Node.js](https://nodejs.org/) 18 or newer and npm.

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd little-lemon

# 2. Install dependencies
npm install

# 3. Start the development server (http://localhost:3000)
npm start
```

## Running the tests

```bash
npm test            # interactive watch mode
npm run test:ci     # run all tests once
```

The tests are in `src/__tests__/` and cover:

- `BookingForm.test.js`: rendering, HTML5 attributes, validation errors,
  disabled/enabled submit button, form submission and API failure
- `Main.test.js`: `initializeTimes`/`updateTimes` reducer logic and the mock API
- `App.test.js`: routing, the confirmation page and the 404 page

## Production build

```bash
npm run build
```

## Project structure

```
src/
  api/api.js            Mock booking API (fetchAPI, submitAPI)
  assets/               Logo and illustrations
  components/
    Header.js, Nav.js, Footer.js
    Hero.js, Specials.js, Testimonials.js, About.js
    Main.js             Routes + booking state (useReducer)
    BookingForm.js      Booking form + validate()
  pages/
    HomePage.js, BookingPage.js, ConfirmedBooking.js, NotFound.js
  __tests__/            Unit tests
  App.js, App.css, index.js
```

## Notes

The course's remote `api.js` script is replaced by a local mock in
`src/api/api.js`, so the app and tests work offline. The illustrations are
simple SVGs in place of food photography.
