let saveButton = document.getElementById("saveBtn");
let ourtable = document.getElementById("mytable");
let myform = document.getElementById("studentForm");

saveButton.addEventListener("click", function (e) {
    e.preventDefault();
    let nameInput = document.getElementById("name");
    let ageInput = document.getElementById("age");
    let genderSelect = document.getElementById("gender");
    let courseSelect = document.getElementById("course");
    let emailInput = document.getElementById("email");
    if (nameInput.value === "" || ageInput.value === "" || genderSelect.value === "" || courseSelect.value === "" || emailInput.value === "") {
        alert("All fields are mandatory. Please fill out all fields.");
        return false;
    }

    else {
        let newinput = document.createElement("tr");
        newinput.innerHTML = `<th>${nameInput.value.trim()}</th><th>${ageInput.value.trim()}</th><th>${genderSelect.value.trim()}</th><th>${courseSelect.value.trim()}</th><th>${emailInput.value.trim()}</th><th><button id="newbtn"  onclick = "edit(event)">Edit</button><button id="newbtn2" onclick="del(event)">Delete</button><button id="upsbtn" onclick = "update(event)">Update</button></th>`
        ourtable.append(newinput);
        nameInput.value = "";
        ageInput.value = "";
        genderSelect.value = "";
        courseSelect.value = "";
        emailInput.value = "";
    }
})

let delbutton = document.getElementById("newbtn2");

function del(event) {
    event.target.closest("tr").remove();
}



let editbutton = document.getElementById("newbtn");

function edit(event) {
    let nameInput = document.getElementById("name");
    let ageInput = document.getElementById("age");
    let genderSelect = document.getElementById("gender");
    let courseSelect = document.getElementById("course");
    let emailInput = document.getElementById("email");
    let upbtn = document.getElementById("upsbtn");
    let saveButton = document.getElementById("saveBtn");
    let editbutton = document.getElementById("newbtn");
    let row = event.target.closest("tr");
    let delbutton = document.getElementById("newbtn2");
    nameInput.value = row.cells[0].textContent;
    ageInput.value = row.cells[1].textContent;
    genderSelect.value = row.cells[2].textContent;
    courseSelect.value = row.cells[3].textContent;
    emailInput.value = row.cells[4].textContent;
    saveButton.style.display = "none";
    upbtn.style.display = "block";
    editbutton.style.display = "none";
    delbutton.style.display = "none";
}


let upbtn = document.getElementById("upsbtn");

function update(event){
    event.preventDefault();
    let nameInput = document.getElementById("name");
    let ageInput = document.getElementById("age");
    let genderSelect = document.getElementById("gender");
    let courseSelect = document.getElementById("course");
    let emailInput = document.getElementById("email");
    let upbtn = document.getElementById("upsbtn");
    let editbutton = document.getElementById("newbtn");
    let delbutton = document.getElementById("newbtn2");
    let row = event.target.closest("tr");
    row.cells[0].textContent = nameInput.value.trim();
    row.cells[1].textContent = ageInput.value.trim();
    row.cells[2].textContent = genderSelect.value.trim();
    row.cells[3].textContent = courseSelect.value.trim();
    row.cells[4].textContent = emailInput.value.trim();
    upbtn.style.display = "none";
    editbutton.style.display = "inline";
    saveButton.style.display = "block";
    delbutton.style.display = "inline"

    nameInput.value = "";
    ageInput.value = "";
    genderSelect.value = "";
    courseSelect.value = "";
    emailInput.value = "";
}