const birthDateString = document.getElementById("date-of-birth").value;
const endDateString = document.getElementById("age-till-date").value;

function calculateAge() {
  const birthDateString = document.getElementById("date-of-birth").value;
  const endDateString = document.getElementById("age-till-date").value;
  if (birthDateString === "") {
    document.getElementById("date-of-birth").style.borderColor = "red";
    return;
  }
  if (endDateString === "") {
    document.getElementById("age-till-date").style.borderColor = "red";
    return;
  }
  if (birthDateString !== "") {
    document.getElementById("date-of-birth").style.borderColor = "#c66c00";
  }
  if (endDateString === "") {
    document.getElementById("age-till-date").style.borderColor = "#c66c00";
  }
  const birthDate = new Date(birthDateString);
  const endDate = new Date(endDateString);
  let age = endDate.getFullYear() - birthDate.getFullYear();
  const m = endDate.getMonth() - birthDate.getMonth();

  if (m < 0 || (m === 0 && endDate.getDate() < birthDate.getDate())) {
    age--;
  }
  document.getElementById("age").textContent = "Age: " + age + " years.";
  return age;
}

document
  .getElementById("calc")
  .addEventListener("click", function validation() {
    const birthDateString = document
      .getElementById("date-of-birth")
      .value.trim();
    const endDateString = document.getElementById("age-till-date").value.trim();
    if (birthDateString === "") {
      document.getElementById("date-of-birth").style.borderColor = "red";

      if (endDateString === "") {
        document.getElementById("age-till-date").style.borderColor = "red";
      }
      document.getElementById("display-error").style.visibility = "visible";
      return;
    }
    if (endDateString === "") {
      document.getElementById("age-till-date").style.borderColor = "red";
      document.getElementById("display-error").style.visibility = "visible";
      return;
    }
    document.getElementById("date-of-birth").style.borderColor = "#c66c00";
    document.getElementById("age-till-date").style.borderColor = "#c66c00";
    document.getElementById("display-error").style.visibility = "hidden";
  });

birthDateString.addEventListener("onChange", function updateBirthDate() {
  birthDateString = document.getElementById("date-of-birth").value;
});
birthDateString.addEventListener("onChange", function updateEndDate() {
  endDateString = document.getElementById("age-till-date").value;
});
