document.getElementById("loginForm").addEventListener("submit", async (e) => { 
  e.preventDefault();

  const data = {
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  const res = await fetch("http://localhost:5000/api/students/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();

  if (result.student) {
    alert("Login successful");

    localStorage.setItem("studentId", result.student._id);

    window.location.href = "dashboard.html";
  } else {
    alert("Invalid credentials");
  }
});
