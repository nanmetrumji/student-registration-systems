const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const matric = document.getElementById("matric").value;
    const department = document.getElementById("department").value;
    const level = document.getElementById("level").value;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${matric}</td>
        <td>${department}</td>
        <td>${level}</td>
        <td>
            <button class="delete-btn">Delete</button>
        </td>
    `;

    studentList.appendChild(row);

    row.querySelector(".delete-btn").addEventListener("click", function(){
        row.remove();
    });

    form.reset();

});