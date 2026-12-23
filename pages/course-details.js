const params = new URLSearchParams(window.location.search);
const courseId = params.get("id");

const course = courses.find((course) => course.id === Number(courseId));

const initApp = () => {
  loadCourse();
};

const loadCourse = () => {
  displayCourse(course);
};

const displayCourse = (course) => {
  const courseDetailsContainer = document.querySelector(
    "#course-details-container",
  );
  const courseImage = document.createElement("img");
  courseImage.src = course.imageUrl;
  courseImage.alt = course.title;
  courseImage.classList.add("course-details__image");

  courseDetailsContainer.appendChild(courseImage);
  const courseTitle = document.createElement("h1");
  courseTitle.textContent = course.title;

  const courseDescription = document.createElement("p");
  courseDescription.textContent = course.description;

  const courseNumber = document.createElement("p");
  courseNumber.textContent = `Kursnummer: ${course.courseNumber}`;

  const courseCategory = document.createElement("p");
  courseCategory.textContent = `Kategori: ${course.category}`;

  const courseStartDate = document.createElement("p");
  courseStartDate.textContent = `Startdatum: ${course.startDate}`;

  const courseDuration = document.createElement("p");
  courseDuration.textContent = `Längd: ${course.duration}`;

  const courseFormat = document.createElement("p");
  courseFormat.textContent = `Format: ${course.format}`;

  const coursePrice = document.createElement("p");
  coursePrice.textContent = `Pris: ${course.price.toLocaleString("sv-SE")} kr`;

  courseDetailsContainer.appendChild(courseTitle);
  courseDetailsContainer.appendChild(courseDescription);
  courseDetailsContainer.appendChild(courseNumber);
  courseDetailsContainer.appendChild(courseCategory);
  courseDetailsContainer.appendChild(courseStartDate);
  courseDetailsContainer.appendChild(courseDuration);
  courseDetailsContainer.appendChild(courseFormat);
  courseDetailsContainer.appendChild(coursePrice);

  const bookingLink = document.createElement("a");
  bookingLink.textContent = "Boka kurs";
  bookingLink.href = `booking.html?id=${course.id}`;
  bookingLink.classList.add("btn", "btn--primary");

  courseDetailsContainer.appendChild(bookingLink);
};

document.addEventListener("DOMContentLoaded", initApp);
