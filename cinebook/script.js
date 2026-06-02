document.addEventListener("DOMContentLoaded", () => {
  const movieGrid = document.getElementById("movieGrid");
  const showtimeGrid = document.getElementById("showtimeGrid");
  const seatContainer = document.getElementById("seatContainer");
  const comboGrid = document.getElementById("comboGrid");
  const searchInput = document.getElementById("movieSearch");
  const themeToggle = document.getElementById("themeToggle");
  const bookingTimerText = document.getElementById("bookingTimer");
  const selectedMovieSpan = document.getElementById("selectedMovie");
  const selectedShowtimeSpan = document.getElementById("selectedShowtime");
  const countSpan = document.getElementById("count");
  const seatPriceSpan = document.getElementById("seatPrice");
  const foodPriceSpan = document.getElementById("foodPrice");
  const totalSpan = document.getElementById("total");
  const selectedSeatsSummary = document.getElementById("selectedSeatsSummary");
  const selectedCombosSummary = document.getElementById("selectedCombosSummary");
  const activePoster = document.getElementById("activePoster");
  const activeGenre = document.getElementById("activeGenre");
  const bookBtn = document.getElementById("bookBtn");
  const clearBtn = document.getElementById("clearBtn");

  // Auth elements
  const loginBtn = document.getElementById("loginBtn");
  const registerBtn = document.getElementById("registerBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const userNameSpan = document.getElementById("userName");
  const loginModal = document.getElementById("loginModal");
  const registerModal = document.getElementById("registerModal");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  if (!movieGrid || !showtimeGrid || !seatContainer || !comboGrid || !bookBtn) {
    return;
  }

  const AUTH_KEYS = {
    users: "cinebook_users",
    current: "cinebook_currentUser"
  };

  function getUsers() {
    return safeParse(localStorage.getItem(AUTH_KEYS.users), []);
  }

  function saveUsers(users) {
    localStorage.setItem(AUTH_KEYS.users, JSON.stringify(users));
  }

  function findUserByEmail(email) {
    if (!email) return null;
    return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
  }

  function registerUser(name, email, password) {
    if (!name || !email || !password) {
      return { ok: false, message: "All fields are required." };
    }
    if (findUserByEmail(email)) {
      return { ok: false, message: "An account with that email already exists." };
    }
    const users = getUsers();
    const user = { name, email, password };
    users.push(user);
    saveUsers(users);
    setCurrentUser(user);
    return { ok: true, user };
  }

  function loginUser(email, password) {
    const user = findUserByEmail(email);
    if (!user || user.password !== password) {
      return { ok: false, message: "Invalid email or password." };
    }
    setCurrentUser(user);
    return { ok: true, user };
  }

  function setCurrentUser(user) {
    if (user) {
      localStorage.setItem(AUTH_KEYS.current, JSON.stringify({ name: user.name, email: user.email }));
    } else {
      localStorage.removeItem(AUTH_KEYS.current);
    }
    updateAuthUI();
  }

  function getCurrentUser() {
    return safeParse(localStorage.getItem(AUTH_KEYS.current), null);
  }

  function logout() {
    setCurrentUser(null);
  }

  function showElement(el) {
    if (!el) return;
    el.style.display = "block";
  }

  function hideElement(el) {
    if (!el) return;
    el.style.display = "none";
  }

  function updateAuthUI() {
    const user = getCurrentUser();
    if (user) {
      userNameSpan.textContent = `Hello, ${user.name}`;
      showElement(userNameSpan);
      hideElement(loginBtn);
      hideElement(registerBtn);
      showElement(logoutBtn);
    } else {
      userNameSpan.textContent = "";
      hideElement(userNameSpan);
      showElement(loginBtn);
      showElement(registerBtn);
      hideElement(logoutBtn);
    }
  }

  function openModal(modal) {
    if (!modal) return;
    modal.style.display = "block";
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.style.display = "none";
  }

  // Wire auth UI events
  if (loginBtn) loginBtn.addEventListener("click", () => openModal(loginModal));
  if (registerBtn) registerBtn.addEventListener("click", () => openModal(registerModal));
  if (logoutBtn) logoutBtn.addEventListener("click", logout);

  // cancel buttons
  const loginCancel = document.getElementById("loginCancel");
  const registerCancel = document.getElementById("registerCancel");
  if (loginCancel) loginCancel.addEventListener("click", () => closeModal(loginModal));
  if (registerCancel) registerCancel.addEventListener("click", () => closeModal(registerModal));

  if (registerForm) {
    registerForm.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const name = document.getElementById("registerName").value.trim();
      const email = document.getElementById("registerEmail").value.trim();
      const password = document.getElementById("registerPassword").value;
      const result = registerUser(name, email, password);
      if (!result.ok) {
        alert(result.message);
        return;
      }
      closeModal(registerModal);
      updateAuthUI();
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;
      const result = loginUser(email, password);
      if (!result.ok) {
        alert(result.message);
        return;
      }
      closeModal(loginModal);
      updateAuthUI();
    });
  }

  // initialize auth UI
  updateAuthUI();

  const ROWS = ["A", "B", "C", "D", "E", "F"];
  const COLS = 8;
  const HOLD_DURATION_MS = 2 * 60 * 1000;
  const MOVIES = [
    {
      id: "avengers",
      title: "Avengers: Endgame",
      price: 220,
      genre: "Action, Sci-Fi",
      language: "English",
      runtime: "3h 1m",
      showtimes: ["10:00 AM", "1:30 PM", "6:45 PM"],
      poster: posterData("Avengers", "#38bdf8", "#0f172a"),
      blurb: "Earth's mightiest heroes return for one final stand."
    },
    {
      id: "leo",
      title: "Leo",
      price: 180,
      genre: "Action, Thriller",
      language: "Tamil",
      runtime: "2h 44m",
      showtimes: ["11:15 AM", "4:00 PM", "8:30 PM"],
      poster: posterData("Leo", "#f97316", "#431407"),
      blurb: "An intense, stylized action drama with a fierce lead."
    },
    {
      id: "goat",
      title: "GOAT",
      price: 200,
      genre: "Sports, Drama",
      language: "Tamil",
      runtime: "2h 35m",
      showtimes: ["9:45 AM", "3:10 PM", "7:50 PM"],
      poster: posterData("GOAT", "#22c55e", "#052e16"),
      blurb: "A high-stakes journey about legacy, pressure, and winning."
    }
  ];

  const COMBOS = [
    { id: "classic", name: "Classic Combo", items: "Large Popcorn + Coke", price: 149 },
    { id: "nachos", name: "Nacho Blast", items: "Nachos + Cheese Dip + Soda", price: 189 },
    { id: "family", name: "Family Feast", items: "2 Popcorns + 2 Sodas", price: 249 },
    { id: "sweet", name: "Sweet Treat", items: "Caramel Popcorn + Milkshake", price: 169 }
  ];

  const CATEGORY_RULES = [
    { rows: ["A", "B"], name: "Silver", className: "silver", multiplier: 1 },
    { rows: ["C", "D"], name: "Gold", className: "gold", multiplier: 1.25 },
    { rows: ["E", "F"], name: "Platinum", className: "platinum", multiplier: 1.5 }
  ];

  const STORAGE_KEYS = {
    state: "cinebook_state",
    bookings: "bookings",
    theme: "cinebook_theme"
  };

  const defaultState = {
    movieId: MOVIES[0].id,
    showtime: MOVIES[0].showtimes[0],
    selectedSeats: [],
    selectedCombos: [],
    searchQuery: "",
    holdExpiresAt: null,
    theme: localStorage.getItem(STORAGE_KEYS.theme) || "dark"
  };

  let state = loadState();
  let timerHandle = null;

  function posterData(title, primary, secondary) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 560">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${primary}" />
            <stop offset="100%" stop-color="${secondary}" />
          </linearGradient>
        </defs>
        <rect width="420" height="560" rx="32" fill="url(#g)"/>
        <circle cx="330" cy="110" r="72" fill="rgba(255,255,255,0.12)"/>
        <circle cx="90" cy="450" r="112" fill="rgba(255,255,255,0.08)"/>
        <text x="50%" y="48%" text-anchor="middle" font-family="Arial, sans-serif" font-size="54" fill="#fff" font-weight="700">${title}</text>
        <text x="50%" y="58%" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="rgba(255,255,255,0.85)">Now Showing</text>
      </svg>
    `;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function loadState() {
    const stored = safeParse(localStorage.getItem(STORAGE_KEYS.state), null);
    return {
      ...defaultState,
      ...(stored || {})
    };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEYS.state, JSON.stringify({
      movieId: state.movieId,
      showtime: state.showtime,
      selectedSeats: state.selectedSeats,
      selectedCombos: state.selectedCombos,
      searchQuery: state.searchQuery,
      holdExpiresAt: state.holdExpiresAt,
      theme: state.theme
    }));
    localStorage.setItem(STORAGE_KEYS.theme, state.theme);
  }

  function safeParse(value, fallback) {
    try {
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  }

  function getMovie(movieId) {
    return MOVIES.find((movie) => movie.id === movieId) || MOVIES[0];
  }

  function getSeatCategory(row) {
    return CATEGORY_RULES.find((rule) => rule.rows.includes(row)) || CATEGORY_RULES[0];
  }

  function getBookingKey(movieId, showtime) {
    return `bookedSeats_${movieId}_${encodeURIComponent(showtime)}`;
  }

  function getBookedSeats(movieId, showtime) {
    return safeParse(localStorage.getItem(getBookingKey(movieId, showtime)), []);
  }

  function formatHoldTime(milliseconds) {
    const safeMilliseconds = Math.max(0, milliseconds);
    const minutes = String(Math.floor(safeMilliseconds / 60000)).padStart(2, "0");
    const seconds = String(Math.floor((safeMilliseconds % 60000) / 1000)).padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  function clearHoldTimer(resetLabel = true) {
    if (timerHandle) {
      window.clearInterval(timerHandle);
      timerHandle = null;
    }

    state.holdExpiresAt = null;
    if (bookingTimerText && resetLabel) {
      bookingTimerText.textContent = "Complete booking in 02:00";
      bookingTimerText.classList.remove("timer-warning", "timer-expired");
    }
  }

  function expireHoldTimer() {
    state.selectedSeats = [];
    state.selectedCombos = [];
    clearHoldTimer(false);
    renderSeats();
    renderCombos();
    updateSummary();
    saveState();
    if (bookingTimerText) {
      bookingTimerText.textContent = "Time expired. Selected seats released.";
      bookingTimerText.classList.add("timer-expired");
      bookingTimerText.classList.remove("timer-warning");
    }
  }

  function refreshHoldTimer() {
    if (!bookingTimerText) {
      return;
    }

    if (!state.selectedSeats.length || !state.holdExpiresAt) {
      clearHoldTimer();
      return;
    }

    const remaining = state.holdExpiresAt - Date.now();
    if (remaining <= 0) {
      bookingTimerText.textContent = "Time expired";
      bookingTimerText.classList.add("timer-expired");
      expireHoldTimer();
      return;
    }

    bookingTimerText.textContent = `Complete booking in ${formatHoldTime(remaining)}`;
    bookingTimerText.classList.toggle("timer-warning", remaining <= 30000);
    bookingTimerText.classList.remove("timer-expired");
  }

  function startHoldTimer() {
    if (!state.selectedSeats.length) {
      clearHoldTimer();
      return;
    }

    if (!state.holdExpiresAt || state.holdExpiresAt <= Date.now()) {
      state.holdExpiresAt = Date.now() + HOLD_DURATION_MS;
    }

    refreshHoldTimer();
    if (!timerHandle) {
      timerHandle = window.setInterval(refreshHoldTimer, 1000);
    }
    saveState();
  }

  function restoreHoldTimer() {
    if (!state.selectedSeats.length || !state.holdExpiresAt) {
      clearHoldTimer();
      return;
    }

    if (state.holdExpiresAt <= Date.now()) {
      expireHoldTimer();
      return;
    }

    if (!timerHandle) {
      timerHandle = window.setInterval(refreshHoldTimer, 1000);
    }
    refreshHoldTimer();
  }

  function setTheme(theme) {
    state.theme = theme;
    document.body.classList.toggle("theme-light", theme === "light");
    document.body.classList.toggle("theme-dark", theme !== "light");
    themeToggle.setAttribute("aria-pressed", String(theme === "light"));
    themeToggle.textContent = theme === "light" ? "☀ Light Mode" : "🌙 Dark Mode";
    saveState();
  }

  function renderMovieCards() {
    const query = state.searchQuery.trim().toLowerCase();
    movieGrid.innerHTML = "";

    MOVIES.filter((movie) => {
      if (!query) {
        return true;
      }
      return [movie.title, movie.genre, movie.language, movie.blurb].some((field) => field.toLowerCase().includes(query));
    }).forEach((movie) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `movie-card ${movie.id === state.movieId ? "active" : ""}`;
      card.dataset.movieId = movie.id;
      card.innerHTML = `
        <img class="movie-poster" src="${movie.poster}" alt="${movie.title} poster">
        <div class="movie-card-body">
          <div class="movie-card-top">
            <span class="movie-chip">${movie.genre}</span>
            <span class="movie-price">₹${movie.price}</span>
          </div>
          <h3>${movie.title}</h3>
          <div class="movie-language">${movie.language}</div>
          <p>${movie.blurb}</p>
          <div class="movie-meta">
            <span>Runtime: ${movie.runtime}</span>
            <span>${movie.showtimes.length} showtimes</span>
          </div>
        </div>
      `;
      card.addEventListener("click", () => selectMovie(movie.id));
      movieGrid.appendChild(card);
    });
  }

  function renderShowtimes() {
    const movie = getMovie(state.movieId);
    showtimeGrid.innerHTML = movie.showtimes.map((time) => `
      <button type="button" class="showtime-btn ${time === state.showtime ? "active" : ""}" data-showtime="${time}">${time}</button>
    `).join("");

    showtimeGrid.querySelectorAll(".showtime-btn").forEach((button) => {
      button.addEventListener("click", () => selectShowtime(button.dataset.showtime));
    });
  }

  function renderCombos() {
    comboGrid.innerHTML = COMBOS.map((combo) => `
      <label class="combo-card ${state.selectedCombos.includes(combo.id) ? "active" : ""}">
        <input type="checkbox" value="${combo.id}" ${state.selectedCombos.includes(combo.id) ? "checked" : ""}>
        <span class="combo-check"></span>
        <span class="combo-content">
          <strong>${combo.name}</strong>
          <small>${combo.items}</small>
        </span>
        <span class="combo-price">₹${combo.price}</span>
      </label>
    `).join("");

    comboGrid.querySelectorAll("input[type='checkbox']").forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        const comboId = checkbox.value;
        state.selectedCombos = checkbox.checked
          ? [...new Set([...state.selectedCombos, comboId])]
          : state.selectedCombos.filter((id) => id !== comboId);
        renderCombos();
        updateSummary();
        saveState();
      });
    });
  }

  function renderSeats() {
    const bookedSeats = new Set(getBookedSeats(state.movieId, state.showtime));
    const movie = getMovie(state.movieId);
    seatContainer.innerHTML = "";

    ROWS.forEach((row) => {
      for (let column = 1; column <= COLS; column += 1) {
        const seatId = `${row}${column}`;
        const category = getSeatCategory(row);
        const seat = document.createElement("button");
        seat.type = "button";
        seat.className = `seat ${category.className}`;
        seat.dataset.seatNumber = seatId;
        seat.dataset.category = category.name;
        seat.dataset.price = String(Math.round(movie.price * category.multiplier));
        seat.dataset.isBookable = bookedSeats.has(seatId) ? "false" : "true";

        if (bookedSeats.has(seatId)) {
          seat.classList.add("booked");
        } else if (state.selectedSeats.includes(seatId)) {
          seat.classList.add("selected");
        } else {
          seat.classList.add("available");
        }

        seat.innerHTML = `<strong>${seatId}</strong><span>${category.name}</span>`;
        seatContainer.appendChild(seat);
      }
    });

    activePoster.src = movie.poster;
    activePoster.alt = `${movie.title} poster`;
    activeGenre.textContent = `${movie.genre} · ${movie.runtime}`;
    selectedMovieSpan.textContent = movie.title;
    selectedShowtimeSpan.textContent = state.showtime;
  }

  function updateSummary() {
    const selectedSeats = state.selectedSeats.map((seatId) => {
      const seatElement = seatContainer.querySelector(`[data-seat-number="${seatId}"]`);
      return {
        seatId,
        category: seatElement ? seatElement.dataset.category : "Silver",
        price: Number(seatElement ? seatElement.dataset.price : getMovie(state.movieId).price)
      };
    });

    const movie = getMovie(state.movieId);
    const seatTotal = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
    const selectedComboDetails = COMBOS.filter((combo) => state.selectedCombos.includes(combo.id));
    const foodTotal = selectedComboDetails.reduce((sum, combo) => sum + combo.price, 0);
    const total = seatTotal + foodTotal;

    countSpan.textContent = String(selectedSeats.length);
    seatPriceSpan.textContent = `₹${seatTotal}`;
    foodPriceSpan.textContent = `₹${foodTotal}`;
    totalSpan.textContent = String(total);
    bookBtn.disabled = selectedSeats.length === 0;

    selectedSeatsSummary.textContent = selectedSeats.length
      ? selectedSeats.map((seat) => `${seat.seatId} (${seat.category})`).join(", ")
      : "No seats selected";
    selectedCombosSummary.textContent = selectedComboDetails.length
      ? selectedComboDetails.map((combo) => `${combo.name} (₹${combo.price})`).join(" · ")
      : "No food combo selected";

    selectedMovieSpan.textContent = movie.title;
  }

  function selectMovie(movieId) {
    state.movieId = movieId;
    state.showtime = getMovie(movieId).showtimes[0];
    state.selectedSeats = [];
    clearHoldTimer();
    renderMovieCards();
    renderShowtimes();
    renderSeats();
    updateSummary();
    saveState();
  }

  function selectShowtime(showtime) {
    state.showtime = showtime;
    state.selectedSeats = [];
    clearHoldTimer();
    renderShowtimes();
    renderSeats();
    updateSummary();
    saveState();
  }

  function clearDraftSelection() {
    state.selectedSeats = [];
    state.selectedCombos = [];
    clearHoldTimer();
    renderSeats();
    renderCombos();
    updateSummary();
    saveState();
  }

  function makeBookingId() {
    const now = new Date();
    const datePart = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0")
    ].join("");
    const sameDayCount = safeParse(localStorage.getItem(STORAGE_KEYS.bookings), [])
      .filter((booking) => typeof booking.bookingId === "string" && booking.bookingId.startsWith(`BK${datePart}`))
      .length + 1;
    return `BK${datePart}${String(sameDayCount).padStart(2, "0")}`;
  }

  function seatBreakdown(selectedSeats) {
    return selectedSeats.map((seatId) => {
      const seatElement = seatContainer.querySelector(`[data-seat-number="${seatId}"]`);
      return {
        seatId,
        category: seatElement ? seatElement.dataset.category : "Silver",
        price: Number(seatElement ? seatElement.dataset.price : getMovie(state.movieId).price)
      };
    });
  }

  function comboDetails() {
    return COMBOS.filter((combo) => state.selectedCombos.includes(combo.id));
  }

  seatContainer.addEventListener("click", (event) => {
    const seatButton = event.target.closest(".seat");
    if (!seatButton || seatButton.dataset.isBookable !== "true") {
      return;
    }

    const seatId = seatButton.dataset.seatNumber;
    const isSelected = state.selectedSeats.includes(seatId);
    state.selectedSeats = isSelected
      ? state.selectedSeats.filter((seat) => seat !== seatId)
      : [...state.selectedSeats, seatId];

    seatButton.classList.toggle("selected", !isSelected);
    seatButton.classList.toggle("available", isSelected);
    if (state.selectedSeats.length && !state.holdExpiresAt) {
      startHoldTimer();
    }
    if (!state.selectedSeats.length) {
      clearHoldTimer();
    }
    updateSummary();
    saveState();
  });

  searchInput.addEventListener("input", () => {
    state.searchQuery = searchInput.value;
    renderMovieCards();
    saveState();
  });

  themeToggle.addEventListener("click", () => {
    setTheme(state.theme === "light" ? "dark" : "light");
  });

  clearBtn.addEventListener("click", clearDraftSelection);

  bookBtn.addEventListener("click", () => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      openModal(loginModal);
      return;
    }

    if (state.selectedSeats.length === 0) {
      return;
    }

    const movie = getMovie(state.movieId);
    const seatDetails = seatBreakdown(state.selectedSeats);
    const selectedComboDetails = comboDetails();
    const seatTotal = seatDetails.reduce((sum, seat) => sum + seat.price, 0);
    const foodTotal = selectedComboDetails.reduce((sum, combo) => sum + combo.price, 0);
    const booking = {
      bookingId: makeBookingId(),
      movieId: movie.id,
      movie: movie.title,
      poster: movie.poster,
      genre: movie.genre,
      runtime: movie.runtime,
      showtime: state.showtime,
      price: movie.price,
      seats: seatDetails,
      combos: selectedComboDetails,
      seatTotal,
      foodTotal,
      totalPrice: seatTotal + foodTotal,
      date: new Date().toLocaleString(),
      theme: state.theme,
      language: movie.language,
      qrPayload: `${movie.title}|${state.showtime}|${seatDetails.map((seat) => seat.seatId).join("-")}|${seatTotal + foodTotal}`
    };
    // attach user info
    booking.user = { name: currentUser.name, email: currentUser.email };

    const bookings = safeParse(localStorage.getItem(STORAGE_KEYS.bookings), []);
    bookings.push(booking);
    localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));

    const bookedSeats = getBookedSeats(movie.id, state.showtime);
    bookedSeats.push(...state.selectedSeats);
    localStorage.setItem(getBookingKey(movie.id, state.showtime), JSON.stringify([...new Set(bookedSeats)]));

    sessionStorage.setItem("lastBooking", JSON.stringify(booking));
    state.selectedSeats = [];
    state.selectedCombos = [];
    clearHoldTimer();
    saveState();
    window.location.href = "pages/confirmation.html";
  });

  renderMovieCards();
  renderShowtimes();
  renderCombos();
  renderSeats();
  updateSummary();
  searchInput.value = state.searchQuery;
  setTheme(state.theme);
  restoreHoldTimer();
});
