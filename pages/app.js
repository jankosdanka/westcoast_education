const coursesContainer = document.querySelector("#courses-container");
const initApp = () => {
  loadCourses();
};
const loadCourses = () => {
  const courseList = courses;
  displayCourses(courseList);
  console.log(courseList);
};

const displayCourses = (courseList) => {
  courseList.forEach((course) => {
    const courseCard = document.createElement("div");
    console.log(course.price);
    courseCard.classList.add("course-card");
    courseCard.innerHTML = `
  <h3>${course.title}</h3>

  <div class="course-card__info">
  <p>Kategori: ${course.category}
  <p>Startdatum: ${course.startDate}</p>
  <p>Längd: ${course.duration}</p>
  <p>Pris: ${course.price.toLocaleString("sv-SE")} kr</p>
  </div>
  <a href="course-details.html?id=${course.id}" class="course-card__button">
  Läs mer
</a>

`;
    coursesContainer.appendChild(courseCard);
  });
};

document.addEventListener("DOMContentLoaded", initApp);
