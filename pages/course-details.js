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

  const courseTitle = document.createElement("h1");
  courseTitle.textContent = course.title;

  const courseDescription = document.createElement("p");
  courseDescription.textContent = course.description;

  courseDetailsContainer.appendChild(courseTitle);
  courseDetailsContainer.appendChild(courseDescription);
};

document.addEventListener("DOMContentLoaded", initApp);
