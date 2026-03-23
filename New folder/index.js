// Initial manual data
const initialEmployees = [
    { id: '001', fname: 'John', lname: 'Doe', dob: '1990-01-01', mobile: '1234567890', email: 'john.doe@example.com', dept: 'IT' },
    { id: '002', fname: 'Jane', lname: 'Smith', dob: '1985-05-15', mobile: '0987654321', email: 'jane.smith@example.com', dept: 'HR' },
    { id: '003', fname: 'Bob', lname: 'Johnson', dob: '1992-10-20', mobile: '1122334455', email: 'bob.johnson@example.com', dept: 'Finance' }
];

// Load employees from localStorage, initial 3 are  present
function loadEmployees() {
    let employees = JSON.parse(localStorage.getItem('employees')) || [];
    if (employees.length === 0) {
        employees = [...initialEmployees];
    } else {
        // Ensure initial employees are present
        const initialIds = initialEmployees.map(e => e.id);
        const existingIds = employees.map(e => e.id);
        initialEmployees.forEach(init => {
            if (!existingIds.includes(init.id)) {
                employees.push(init);
            }
        });
    }
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = '';
    employees.forEach((employee, index) => {
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.fname}</td>
            <td>${employee.lname}</td>
            <td>${employee.dob}</td>
            <td>${employee.mobile}</td>
            <td>${employee.email}</td>
            <td>${employee.dept}</td>
            <td>
                <button onclick="editEmployee(${index})">Edit</button>
                <button onclick="deleteEmployee(${index})">Delete</button>
                <a href="details.html?id=${employee.id}"><button>More About</button></a>
            </td>
        `;
        tbody.appendChild(newRow);
    });
}

// Save employees to localStorage
function saveEmployees(employees) {
    localStorage.setItem('employees', JSON.stringify(employees));
}

// Edit employee
function editEmployee(index) {
    const employees = JSON.parse(localStorage.getItem('employees')) || [];
    const employee = employees[index];
    document.getElementById('id').value = employee.id;
    document.getElementById('fname').value = employee.fname;
    document.getElementById('lname').value = employee.lname;
    document.getElementById('dob').value = employee.dob;
    document.getElementById('mobile').value = employee.mobile;
    document.getElementById('email').value = employee.email;
    document.getElementById('dept').value = employee.dept;
    document.getElementById('employeeForm').setAttribute('data-edit-index', index);
    document.querySelector('button[type="submit"]').textContent = 'Update Employee';
}

// Delete employee
function deleteEmployee(index) {
    const employees = JSON.parse(localStorage.getItem('employees')) || [];
    employees.splice(index, 1);
    saveEmployees(employees);
    loadEmployees();
}

// Initialize with existing data
loadEmployees();

document.getElementById('employeeForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const id = document.getElementById('id').value;
    const fname = document.getElementById('fname').value;
    const lname = document.getElementById('lname').value;
    const dob = document.getElementById('dob').value;
    const mobile = document.getElementById('mobile').value;
    const email = document.getElementById('email').value;
    const dept = document.getElementById('dept').value;

    // Get existing employees
    const employees = JSON.parse(localStorage.getItem('employees')) || [];
    const editIndex = this.getAttribute('data-edit-index');

    if (editIndex !== null) {
        // Update existing employee
        employees[editIndex] = { id, fname, lname, dob, mobile, email, dept };
        this.removeAttribute('data-edit-index');
        document.querySelector('button[type="submit"]').textContent = 'Add Employee';
    } else {
        // Add new employee
        employees.push({ id, fname, lname, dob, mobile, email, dept });
    }

    // Save to localStorage
    saveEmployees(employees);

    // Reload the table
    loadEmployees();

    document.getElementById('employeeForm').reset();
});
