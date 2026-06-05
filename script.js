const form = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");

let employees = [];

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const position = document.getElementById("position").value;
    const salary = document.getElementById("salary").value;

    const employee = {
        name,
        position,
        salary
    };

    employees.push(employee);

    displayEmployees();

    form.reset();

});

function displayEmployees(){

    employeeTable.innerHTML = "";

    employees.forEach((employee,index)=>{

        employeeTable.innerHTML += `
        <tr>
            <td>${employee.name}</td>
            <td>${employee.position}</td>
            <td>${employee.salary}</td>
            <td>

                <button
                    class="edit-btn"
                    onclick="editEmployee(${index})">
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteEmployee(${index})">
                    Delete
                </button>

            </td>
        </tr>
        `;

    });

}

function deleteEmployee(index){

    employees.splice(index,1);

    displayEmployees();

}

function editEmployee(index){

    const employee = employees[index];

    document.getElementById("name").value =
    employee.name;

    document.getElementById("position").value =
    employee.position;

    document.getElementById("salary").value =
    employee.salary;

    employees.splice(index,1);

    displayEmployees();

}