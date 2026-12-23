const bookingsContainer = document.querySelector("#bookings-container");
const adminCoursesContainer = document.querySelector(
  "#admin-courses-container",
);
const addCourseForm = document.querySelector("#add-course-form");

const initApp = () => {
  loadBookings();
  loadAdminCourses();
  addCourseForm.addEventListener("submit", handleAddCourse);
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
      <p>Faktureringsadress: ${booking.address}</p>
      <p>E-post: ${booking.email}</p>
      <p>Telefon: ${booking.phone}</p>
    `;

    bookingsContainer.appendChild(bookingCard);
  });
};

const loadAdminCourses = () => {
  const savedCourses = JSON.parse(localStorage.getItem("courses"));
  const allCourses = savedCourses || courses;
  localStorage.setItem("courses", JSON.stringify(allCourses));
  showAllCourses(allCourses);
};

const showAllCourses = (allCourses) => {
  allCourses.forEach((course) => {
    const adminCourseCard = document.createElement("div");
    adminCourseCard.classList.add("course-card");

    adminCourseCard.innerHTML = `
    <h3>${course.title}</h3>
<div class="course-card__info">
  <p>Kursnummer: ${course.courseNumber}</p>
  <p>Kategori: ${course.category}</p>
  <p>Startdatum: ${course.startDate}</p>
  <p>Längd: ${course.duration}</p>
  <p>Format: ${course.format}</p>
  <p>Pris: ${course.price.toLocaleString("sv-SE")} kr</p>
</div>
    <button data-id="${course.id}">Ta bort</button>
    `;

    const deleteButton = adminCourseCard.querySelector("button");
    deleteButton.addEventListener("click", () => {
      const courseId = deleteButton.dataset.id;
      deleteCourse(courseId);
    });
    adminCoursesContainer.appendChild(adminCourseCard);
  });
};
const handleAddCourse = (event) => {
  event.preventDefault();

  const title = document.querySelector("#course-title").value;
  const courseNumber = document.querySelector("#course-number").value;
  const category = document.querySelector("#course-category").value;
  const startDate = document.querySelector("#course-start-date").value;
  const duration = document.querySelector("#course-duration").value;
  const price = Number(document.querySelector("#course-price").value);
  const format = document.querySelector("#course-format").value;
  const description = document.querySelector("#course-description").value;
  const imageUrl = document.querySelector("#course-image").value;

  const newCourse = {
    id: Date.now(),
    title: title,
    courseNumber: courseNumber,
    category: category,
    startDate: startDate,
    duration: duration,
    price: price,
    format: format,
    description: description,
    imageUrl: imageUrl,
  };

  const allCourses = JSON.parse(localStorage.getItem("courses")) || [];

  allCourses.push(newCourse);

  localStorage.setItem("courses", JSON.stringify(allCourses));

  adminCoursesContainer.innerHTML = "";

  showAllCourses(allCourses);

  addCourseForm.reset();
};

const deleteCourse = (courseId) => {
  const allCourses = JSON.parse(localStorage.getItem("courses")) || [];
  const updatedCourses = allCourses.filter((course) => {
    return course.id !== Number(courseId);
  });
  localStorage.setItem("courses", JSON.stringify(updatedCourses));
  adminCoursesContainer.innerHTML = "";
  showAllCourses(updatedCourses);
};
document.addEventListener("DOMContentLoaded", initApp);
