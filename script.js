
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

let students = [];

let editIndex = -1;


const dSelect = document.getElementById('dobDay');

const mSelect = document.getElementById('dobMonth');

const ySelect = document.getElementById('dobYear');

dSelect.innerHTML = `<option value="">Select ur Day</option>` + Array.from({length: 31}, (_, i) => `<option value="${i+1}">${i+1}</option>`).join('');

mSelect.innerHTML = `<option value="">Select ur Month</option>` + months.map((m, i) => `<option value="${i}">${m}</option>`).join('');

ySelect.innerHTML = `<option value="">Select ur Year</option>` + Array.from({length: 80}, (_, i) => `<option value="${2026-i}">${2026-i}</option>`).join('');




function handleLogin() {
    document.getElementById('loginBox').classList.add('hidden');
    document.getElementById('regBox').classList.remove('hidden');
}



function toggleGuardian() {
    const isChecked = document.getElementById('noParents').checked;
    document.getElementById('parentFields').classList.toggle('hidden', isChecked);
    document.getElementById('guardianFields').classList.toggle('hidden', !isChecked);
}





function calcAge() {
    const d = dSelect.value, m = mSelect.value, y = ySelect.value;

    if (d && m && y) {
        const birthDate = new Date(y, m, d);
        const today = new Date();

        let ageYears = today.getFullYear() - birthDate.getFullYear();
        let ageMonths = today.getMonth() - birthDate.getMonth();
        let ageDays = today.getDate() - birthDate.getDate();

       
        if (ageDays < 0) {
            ageMonths--;
            const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            ageDays += prevMonth.getDate();
        }

        if (ageMonths < 0) {
            ageYears--;
            ageMonths += 12;
        }

        document.getElementById('ageDisplay').innerText =
            `Calculated Age: ${ageYears} Years, ${ageMonths} Months, ${ageDays} Days`;
    }
}



function submitForm() {
    const student = {
        title: document.getElementById('title').value,
        name: document.getElementById('name').value,
        sid: document.getElementById('sid').value,
        email: document.getElementById('email').value,
        mobile: document.getElementById('mobile').value,
        dob: `${dSelect.value} ${months[mSelect.value]} ${ySelect.value}`,
        nation: document.getElementById('nation').value,
        aadhar: document.getElementById('aadhar').value,
        address: document.getElementById('addr').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        pin: document.getElementById('pin').value
    };

    if (editIndex === -1) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = -1;
    }

    renderTable();
    resetForm();
}




function renderTable() {
    document.getElementById('tableSection').classList.remove('hidden');
    const tbody = document.getElementById('studentTableBody');
    tbody.innerHTML = students.map((s, i) => `
        <tr>
            <td>${s.sid}</td>
            <td>${s.title} ${s.name}</td>
            <td>${s.dob}</td>
            <td>${s.mobile}</td>
            <td>${s.nation}</td>
            <td class="action-btns">
                <span onclick="viewStudent(${i})" title="View">👁️</span>
                <span onclick="editStudent(${i})" title="Edit">✏️</span>
                <span onclick="deleteStudent(${i})" title="Delete">🗑️</span>
            </td>
        </tr>
    `).join('');
}






function resetForm() {
    document.getElementById('regForm').reset();
    document.getElementById('ageDisplay').innerText = '';
    toggleGuardian();
}






function viewStudent(index) {

    const s = students[index];
    
    document.getElementById('modalContent').innerHTML = `
        <p><strong>ID:</strong> ${s.sid}</p>
        <p><strong>Name:</strong> ${s.title} ${s.name}</p>
        <p><strong>DOB:</strong> ${s.dob}</p>
        <p><strong>Mobile:</strong> ${s.mobile}</p>
        <p><strong>Email:</strong> ${s.email}</p>
        <p><strong>Location:</strong> ${s.city}, ${s.state}</p>
    `;
    document.getElementById('modal').classList.remove('hidden');
    document.getElementById('overlay').classList.remove('hidden');
}




function editStudent(index) {
    const s = students[index];
    editIndex = index;
    document.getElementById('sid').value = s.sid;
    document.getElementById('name').value = s.name;
    document.getElementById('email').value = s.email;
    document.getElementById('mobile').value = s.mobile;
    window.scrollTo({top: 0, behavior: 'smooth'});
}




function deleteStudent(index) {
    if(confirm("Are you sure you want to delete this record?")) {
        students.splice(index, 1);
        renderTable();
    }
}




function closeModal() {
    document.getElementById('modal').classList.add('hidden');
    document.getElementById('overlay').classList.add('hidden');
}