const coursesContainer = document.querySelector("#courses-container");
const initApp = () => {
  loadCourses();
};
const loadCourses = () => {
  const isHomePage = document.querySelector(".popular-courses");

  if (isHomePage) {
    const popularCourses = courses.slice(0, 3);
    displayCourses(popularCourses);
  } else {
    displayCourses(courses);
  }
};

const displayCourses = (courseList) => {
  courseList.forEach((course) => {
    const courseCard = document.createElement("div");
    console.log(course.price);

    courseCard.classList.add("course-card");
    const courseImage = document.createElement("img");
    courseImage.src = course.imageUrl;
    courseImage.alt = course.title;
    courseImage.classList.add("course-card__image");
    courseCard.innerHTML = `
  <h3>${course.title}</h3>

 <div class="course-card__info">
  <p>Kursnummer: ${course.courseNumber}</p>
  <p>Kategori: ${course.category}</p>
  <p>Startdatum: ${course.startDate}</p>
  <p>Längd: ${course.duration}</p>
  <p>Format: ${course.format}</p>
  <p>Pris: ${course.price.toLocaleString("sv-SE")} kr</p>
</div>
  <a href="course-details.html?id=${course.id}" class="course-card__button">
  Läs mer
</a>

`;
    courseCard.insertBefore(courseImage, courseCard.firstChild);
    coursesContainer.appendChild(courseCard);
  });
};

document.addEventListener("DOMContentLoaded", initApp);
