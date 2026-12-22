# Nova Smart Ticket

A responsive smart bus ticket booking website that makes online seat reservations simple and convenient. Select seats, apply discount coupons, calculate fares, and confirm bookings through an interactive interface.

## 🌐 Live Demo & Repository

- **Live Website:** [Nova Smart Ticket](https://nishattasnimali.github.io/smart-ticketing/)
- **GitHub Repository:** [View Source Code](https://github.com/NishatTasnimAli/smart-ticketing)

## 🚍 Project Overview

Nova Smart Ticket is a frontend-based bus ticket booking website designed to provide a smooth and user-friendly online ticket reservation experience.

Passengers can explore available seats, select up to four seats, apply promotional coupon codes, enter passenger information, and confirm their bookings through a success modal.

## ✨ Features

- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Interactive Seat Selection:** Select up to four seats per booking.
- **Seat Availability:** Selected and booked seats are visually distinguished.
- **Booking Confirmation:** Confirm bookings through a success modal.
- **Booked Seat Lock:** Confirmed seats become unavailable to subsequent passengers during the current page session.
- **Live Price Calculation:** Automatically calculates ticket prices based on selected seats.
- **Discount Coupons:** Supports two promotional coupon codes:
  - `NEW15` – 15% discount.
  - `Couple 20` – 20% discount.
- **Booking Summary:** Displays selected seats, ticket prices, discounts, and grand total.
- **Passenger Information:** Collects passenger name and phone number.
- **Form Validation:** Enables the Next button when required information is provided.
- **Booking Reset:** Clears the current passenger's information after confirmation while keeping previously booked seats unavailable.

## 🛠️ Technologies Used

- HTML5
- CSS3
- Tailwind CSS
- DaisyUI
- Vanilla JavaScript (DOM Manipulation)
- Font Awesome
- Google Fonts

## 📸 Website Sections

1. **Header:** Navigation menu and booking button.
2. **Hero Section:** Introduction to Nova Smart Ticket.
3. **Statistics:** Registered users, tickets sold, and rental partners.
4. **Best Offers:** Promotional discount cards.
5. **Ticket Booking Section:** Bus information, route details, departure time, and fare.
6. **Seat Selection:** Interactive seat layout with availability indicators.
7. **Booking Summary:** Selected seats, pricing, and coupon application.
8. **Passenger Form:** Passenger details and booking confirmation.
9. **Success Modal:** Booking confirmation message.
10. **Footer:** Project information and app download section.

## 🎟️ Booking & Coupon System

| Item | Details |
|---|---|
| Total Seats | 40 |
| Maximum Seats per Booking | 4 |
| Price per Seat | ৳550 |
| Coupon Code | NEW15 |
| NEW15 Discount | 15% |
| Coupon Code | Couple 20 |
| Couple 20 Discount | 20% |

### Example Calculation

For four selected seats:

| Description | Amount |
|---|---:|
| Total Price | ৳2,200 |
| NEW15 Discount (15%) | ৳330 |
| Grand Total | ৳1,870 |

## 📂 Project Structure

```text
smart-ticketing/
│
├── images/
│   ├── bus-logo.png
│   ├── seat-gray.png
│   ├── seat-green-filled.png
│   ├── success.png
│   ├── fare.png
│   └── ...
│
├── index.html
├── index.js
└── README.md
```

## 🚀 Getting Started

Follow these steps to run Nova Smart Ticket locally.

### 1. Clone the Repository

```bash
git clone https://github.com/NishatTasnimAli/smart-ticketing.git
```

### 2. Navigate to the Project Folder

```bash
cd smart-ticketing
```

### 3. Run the Project

Open `index.html` in your browser.

Alternatively, use the **Live Server** extension in Visual Studio Code.

No npm installation or build process is required.

## ⚠️ Project Limitations

- This is currently a frontend-only project.
- Booking information is managed using JavaScript.
- Confirmed seats remain unavailable during the current page session.
- Refreshing the browser resets booked seats.
- No backend, database, authentication, or real payment gateway is currently implemented.

## 👩‍💻 Author

**Nishat Tasnim Ali**

Web Developer

- **GitHub:** [NishatTasnimAli](https://github.com/NishatTasnimAli)
- **Live Project:** [Nova Smart Ticket](https://nishattasnimali.github.io/smart-ticketing/)

## 📄 License

This project is created for learning and development purposes.
