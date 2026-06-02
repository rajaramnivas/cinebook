# 🎬 CineBook - Movie Ticket Booking System

A vanilla HTML, CSS, and JavaScript movie booking app with poster cards, seat categories, food combos, local persistence, and printable tickets.

## 📋 Features

✅ **Movie Cards with Posters** - Browse the catalog visually instead of using a plain dropdown
✅ **Show Time Selection** - Pick from movie-specific showtime slots
✅ **Interactive Seat Layout** - Click seats directly on the grid
✅ **Seat Categories** - Silver, Gold, and Platinum seat tiers with different prices
✅ **Dynamic Price Calculation** - Updates seat and food totals in real time
✅ **Food Combo Selection** - Add snack bundles to the order
✅ **Booking Confirmation Page** - Dedicated post-booking summary screen
✅ **Booking ID Generation** - Unique reference created for every booking
✅ **Booking History** - Review past tickets and reopen them
✅ **LocalStorage Persistence** - Bookings, booked seats, theme, and draft state persist locally
✅ **Search Movies** - Filter the movie catalog by title, genre, or story text
✅ **Dark Mode** - Toggle between dark and light themes
✅ **Responsive Design** - Optimized for desktop, tablet, and mobile layouts
✅ **Ticket Download / Print** - Printable ticket view from the confirmation page

## 🛠 Technologies Used

- **HTML5** - Page structure and semantic markup
- **CSS3** - Modern styling with gradients and animations
- **JavaScript (Vanilla)** - Core logic and interactivity

## 📁 Project Structure

```
movie-ticket-booking/
├── index.html                 # Main booking page
├── style.css                  # All styling (responsive)
├── script.js                  # Core booking logic
├── pages/
│   ├── confirmation.html      # Booking confirmation page
│   └── booking-history.html   # View past bookings
└── README.md                  # This file
```

## 🎯 How to Use

### 1. Open the Project

Simply open `index.html` in your browser or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (with http-server)
npx http-server
```

### 2. Book Tickets

1. Search the catalog or pick a movie card
2. Select a showtime
3. Click seats on the layout to build the booking
4. Add food combos if needed
5. Watch the live total update automatically
6. Click "Book Now" to confirm booking
7. View the confirmation page and print the ticket

### 3. View Booking History

- Click "📋 Booking History" in the navbar
- Search existing bookings by movie, booking ID, or showtime
- Clear entire history if needed

## 📝 Learning Concepts

### DOM Manipulation
- Creating elements dynamically (`createElement`)
- Adding/removing classes (`classList`)
- Event listeners and delegation
- Updating element content

### Events
- Click events
- Change events
- Event bubbling and targeting

### Data Structures
- Objects for storing booking data
- Arrays for seat management
- Structured data with meaningful properties

### LocalStorage
- Saving/retrieving JSON data
- Persisting across page refreshes
- Multiple localStorage keys for different data

### Responsive Design
- CSS Grid for seat layout
- Media queries for mobile
- Flexbox for layouts
- Aspect ratio for responsive squares

## 🎮 Interactive Features

### Seat Selection
- **Available (Gray)** - Click to select
- **Selected (Green)** - Click to deselect
- **Booked (Red)** - Cannot select (already booked)

### Price Calculation
- Automatically updates when seats are selected
- Multiplies number of seats by movie price
- Updates in real-time

### Booking ID
- Generated when booking is confirmed
- Helps track multiple bookings
- Displayed on confirmation and history pages

## 📱 Responsive Design

Optimized for:
- Desktop (1024px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🚀 Enhancements You Can Add

### Easy
- [ ] Add more movies
- [ ] Change seat grid size (increase rows/cols)
- [ ] Add sound effects on seat click
- [ ] Show total seats available

### Medium
- [ ] Dark/Light mode toggle
- [ ] Seat categories (VIP, Standard, Budget)
- [ ] Different prices for different seats
- [ ] Booking timer (hold seat for 5 minutes)
- [ ] Search/filter bookings

### Advanced
- [ ] Payment gateway integration
- [ ] QR code generation for tickets
- [ ] Email confirmation
- [ ] Admin dashboard
- [ ] Database backend (Firebase/Node.js)
- [ ] User authentication
- [ ] Show times and date selection

## 💾 LocalStorage Keys

- **`bookedSeats_<movie>_<showtime>`** - Array of booked seat numbers for a specific screening
- **`bookings`** - Array of booking objects with full details
- **`cinebook_state`** - Draft booking state for persistence across refreshes
- **`cinebook_theme`** - Saved theme preference

## 🐛 Debugging Tips

### Check localStorage in DevTools
```javascript
// View all bookings
console.log(JSON.parse(localStorage.getItem("bookings")));

// View booked seats
console.log(JSON.parse(localStorage.getItem("bookedSeats")));

// Clear everything
localStorage.clear();
```

## 📚 Code Snippets for Learning

### Dynamic Seat Creation
```javascript
for (let i = 1; i <= 48; i++) {
  const seat = document.createElement("div");
  seat.classList.add("seat");
  seat.innerText = i;
  container.appendChild(seat);
}
```

### Event Delegation
```javascript
seatContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("seat")) {
    e.target.classList.toggle("selected");
  }
});
```

### localStorage Usage
```javascript
// Save
localStorage.setItem("bookings", JSON.stringify(bookings));

// Retrieve
const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
```

## 🎓 Perfect For

- ✅ JavaScript beginners
- ✅ Portfolio projects
- ✅ Learning DOM manipulation
- ✅ Understanding event handling
- ✅ Practice with localStorage
- ✅ Responsive design practice

## 📄 License

Free to use for educational and personal projects.

## 👨‍💻 Author

Created as a learning project for JavaScript fundamentals.

---

**Happy Coding! 🎬**
