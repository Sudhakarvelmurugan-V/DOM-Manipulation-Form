const form = document.getElementById("studentForm");
const tableBody = document.querySelector(".studentTableBody");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastname").value;
  const email = document.getElementById("email").value;
  const address = document.getElementById("address").value;
  const pincode = document.getElementById("pincode").value;
  const state = document.getElementById("state").value;
  const country = document.getElementById("country").value;

  const gender = document.querySelector('input[name="Gender"]:checked').value;

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${firstName}</td>
    <td>${lastName}</td>
    <td>${email}</td>
    <td>${address}</td>
    <td>${pincode}</td>
    <td>${gender}</td>
    <td>${state}</td>
    <td>${country}</td>
  `;

  tableBody.appendChild(row);

  form.reset();
});
