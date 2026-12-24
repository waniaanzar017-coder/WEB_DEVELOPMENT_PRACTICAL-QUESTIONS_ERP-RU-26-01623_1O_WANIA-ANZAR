// Builds the education table and skill list from student.json
async function loadStudent() {
  try {
    const response = await fetch("student.json");
    const { education, skills } = await response.json();

    for (const item of education) {
      const row = document.querySelector("#education-table").insertRow();
      row.insertCell().textContent = item.level;
      row.insertCell().textContent = item.place;
    }

    for (const skill of skills) {
      const bar = document.createElement("div");
      bar.className = "bar";
      bar.textContent = skill;
      document.querySelector("#skill-list").append(bar);
    }
  } catch (error) {
    console.warn("student.json loads only through a web server", error);
  }
}

loadStudent();
