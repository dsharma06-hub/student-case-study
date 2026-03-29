async function loadCourses() {
  try {
    const res = await fetch("http://localhost:5000/api/courses");
    const courses = await res.json();

    const container = document.getElementById("courses");
    container.innerHTML = "";

    courses.forEach(course => {
      const div = document.createElement("div");

      div.innerHTML = `
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <button onclick="enroll('${course._id}')">Enroll</button>
        <hr>
      `;

      container.appendChild(div);
    });
  } catch (error) {
    console.log("Error:", error);
  }
}

async function enroll(courseId) {
  const studentId = localStorage.getItem("studentId");

  const res = await fetch("http://localhost:5000/api/enroll", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ studentId, courseId })
  });

  const result = await res.json();
  alert(result.message);
}

loadCourses();
