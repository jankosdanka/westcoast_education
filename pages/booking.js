const bookingForm = document.querySelector("#booking-form");
const params = new URLSearchParams(window.location.search);
const courseId = params.get("id");

const course = courses.find((course) => course.id === Number(courseId));

const initApp = () => {
  loadCourse();
  bookingForm.addEventListener("submit", handleBooking);
};

const loadCourse = () => {
  displayCourse(course);
};

const displayCourse = (course) => {
  const bookingContainer = document.querySelector("#booking-course");

  const courseTitle = document.createElement("h2");
  courseTitle.textContent = course.title;

  bookingContainer.appendChild(courseTitle);
};

const handleBooking = (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const phone = document.querySelector("#phone").value;

  console.log(name, email, phone);
};
document.addEventListener("DOMContentLoaded", initApp);
