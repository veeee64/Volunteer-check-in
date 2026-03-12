  const volunteers = [];
  const form = document.getElementById("volunteerForm");
  const tableBody = document.querySelector("#volunteerTable tbody");

  form.addEventListener("submit", function(event) {
    event.preventDefault();
    
    //makes the arrays for the script
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const years = parseInt(document.getElementById("years").value, 10);

    //adds alerts so that all data is appropriate
    if (!name || !email || isNaN(years) || years < 0) {
      alert("Please fill in all fields correctly.");
      return;
    }

    const volunteer = { name, email, years, checkedIn: false };
    volunteers.push(volunteer);
    updateTable();

    form.reset();
  });
  //funtion for the button
  function updateTable() {
    tableBody.innerHTML = "";
    volunteers.forEach((volunteer, index) => {
      const row = document.createElement("tr");
      //makes it into a grid like for mat
      row.innerHTML = `
        <td>${volunteer.name}</td>
        <td>${volunteer.email}</td>
        <td>${volunteer.years}</td>
        <td>
          <input type="checkbox" ${volunteer.checkedIn ? "checked" : ""} 
            onchange="toggleCheckIn(${index})">
        </td>
      `;

      tableBody.appendChild(row);
    });
  }
  //makes the check in box clickable/toggleable
  function toggleCheckIn(index) {
    volunteers[index].checkedIn = !volunteers[index].checkedIn;
  }
