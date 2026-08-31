function calculateResult() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let department = document.getElementById("department").value;

    let mark1 = Number(document.getElementById("mark1").value);
    let mark2 = Number(document.getElementById("mark2").value);
    let mark3 = Number(document.getElementById("mark3").value);

    if (name === "" || age === "" || department === "" ||
        isNaN(mark1) || isNaN(mark2) || isNaN(mark3)) {

        alert("Please fill all the fields.");
        return;
    }

    let total = mark1 + mark2 + mark3;
    let average = total / 3;

    let grade;

    if (average >= 90) {
        grade = "A+";
    }
    else if (average >= 80) {
        grade = "A";
    }
    else if (average >= 70) {
        grade = "B";
    }
    else if (average >= 60) {
        grade = "C";
    }
    else if (average >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    document.getElementById("result").innerHTML =
        "<b>Student Name:</b> " + name + "<br>" +
        "<b>Age:</b> " + age + "<br>" +
        "<b>Department:</b> " + department + "<br>" +
        "<b>Total Marks:</b> " + total + "<br>" +
        "<b>Average:</b> " + average.toFixed(2) + "<br>" +
        "<b>Grade:</b> " + grade;
}


function saveData() {

    let studentData = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        department: document.getElementById("department").value,
        mark1: document.getElementById("mark1").value,
        mark2: document.getElementById("mark2").value,
        mark3: document.getElementById("mark3").value
    };

    localStorage.setItem("studentData", JSON.stringify(studentData));

    alert("Data saved successfully!");
}


function loadData() {

    let data = localStorage.getItem("studentData");

    if (data) {

        let studentData = JSON.parse(data);

        document.getElementById("name").value = studentData.name;
        document.getElementById("age").value = studentData.age;
        document.getElementById("department").value = studentData.department;
        document.getElementById("mark1").value = studentData.mark1;
        document.getElementById("mark2").value = studentData.mark2;
        document.getElementById("mark3").value = studentData.mark3;

        alert("Data loaded successfully!");

    } else {

        alert("No saved data found.");

    }
}


function clearData() {

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("department").value = "";
    document.getElementById("mark1").value = "";
    document.getElementById("mark2").value = "";
    document.getElementById("mark3").value = "";

    document.getElementById("result").innerHTML =
        "Result will be displayed here.";
}
