/*
Using jQuery syntax, complete the following exercise:
1. Create a function for the Save button using its ID, saveBtn. Use a jQuery selector by ID and an anonymous function.
2. When the user clicks the button, display an alert with the message: "Save Button".
3. Add an event to prevent the default form behavior, which causes the page to refresh when the button is clicked.
Reminder: Use jQuery syntax for all event handling.
*/



function Person(username, firstName, lastName, age){
    this.username = username;
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
}

$("#saveBtn").click(function(event) {
    event.preventDefault();
    // alert("Save Button");

    // Get the values from the input fields using jquery
    let username = $("#username").val().trim();
    let firstName = $("#firstName").val().trim();
    let lastName = $("#lastName").val().trim();
    let age = $("#age").val().trim();

    // validate the fields
    if (username == "" || firstName == "" || lastName == "" || age == "") {
        alert("All fields are required");
    } else {

        // create a new person object
        let person = new Person(username, firstName, lastName, age);
        console.log("person:", person);


        // save to local storage
        /*localStorage.setItem("usernameKey", username);
        localStorage.setItem("firstNameKey", firstName);
        localStorage.setItem("lastNameKey", lastName);
        localStorage.setItem("ageKey", age);*/


        // Convert the person object to a JSON string and save it to local storage
        localStorage.setItem("personKey", JSON.stringify(person));


        // clear the fields
        $("#username").val("");
        $("#firstName").val("");
        $("#lastName").val("");
        $("#age").val("");

        // confirm
        alert("Data saved successfully");
    }
});

$("#deleteBtn").click(function(event) {
    event.preventDefault();

    let confirmDelete = confirm("Are you sure you want to delete the data?");
    if (!confirmDelete) {
        return; // Exit the function if the user cancels the deletion
    }
    localStorage.clear("personKey");
    alert("Data deleted successfully");
});

$("#retrieveBtn").click(function(event) {
    event.preventDefault();
    let person = JSON.parse(localStorage.getItem("personKey"));
    
    let list = document.getElementById("personList");

    list.innerHTML = 
        `<li class="list-group-item">Username: ${person.username}</li>
        <li class="list-group-item">First Name: ${person.firstName}</li>
        <li class="list-group-item">Last Name: ${person.lastName}</li>
        <li class="list-group-item">Age: ${person.age}</li>`;
});