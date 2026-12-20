const bookingsContainer = document.querySelector("#bookings-container");

const initApp = () => {
  loadBookings();
};

const loadBookings = () => {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  displayBookings(bookings);
};

const displayBookings = (bookings) => {
  bookings.forEach((booking) => {
    const bookingCard = document.createElement("div");

    bookingCard.innerHTML = `
      <h3>${booking.courseTitle}</h3>
      <p>Namn: ${booking.name}</p>
      <p>E-post: ${booking.email}</p>
      <p>Telefon: ${booking.phone}</p>
    `;

    bookingsContainer.appendChild(bookingCard);
  });
};
document.addEventListener("DOMContentLoaded", initApp);
