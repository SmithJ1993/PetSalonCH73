// Part 1 remember to create service, then display service, then save to local storage, then clear the form and alert the user
let services = [];
let storedServices = localStorage.getItem("services");
if (storedServices) {
    services = JSON.parse(storedServices);
}

function Service(name, description, price){
    this.name = name;
    this.description = description;
    this.price = price;
}
    // function to register services using jquery and the button id
$("#registerService").click(function(event) {
      // Prevent the browser from refreshing //
    event.preventDefault();

    // Get the values from the input fields
    let serviceName = $("#serviceName").val().trim();
    let serviceDescription = $("#serviceDescription").val().trim();
    let servicePrice = $("#servicePrice").val().trim();

    //Validate the fields
    if(serviceName == ""){
    $("#serviceName").css("border", "solid red 2px");
    } else {
    $("#serviceName").css("border", "");
    }

    if(serviceDescription == ""){
    $("#serviceDescription").css("border", "solid red 2px");
    } else {
    $("#serviceDescription").css("border", "");
    }

    if(servicePrice == ""){
    $("#servicePrice").css("border", "solid red 2px");
    } else {
    $("#servicePrice").css("border", "");
    }

    if (
    serviceName == "" ||
    serviceDescription == "" ||
    servicePrice == ""
    ){
    alert("All fields are required");
    } else {
    
    let service = new Service(
    serviceName,
    serviceDescription,
    servicePrice
    );
    services.push(service);
    displayService(service);
    
    // save to local storage
    localStorage.setItem("services", JSON.stringify(services));

    // clear the form
    $("#serviceName").val("");
    $("#serviceDescription").val("");
    $("#servicePrice").val("");

    $("#serviceName").css("border", "");
    $("#serviceDescription").css("border", "");
    $("#servicePrice").css("border", "");
    alert("Service registered successfully");
    }
});

// Part 2

function displayService(service) {
    let card = `
    <div class="card shadow-sm border-0 mb-3">
        <div class="card-body">

            <div class="d-flex justify-content-between align-items-center">

            <h3 class="card-title fw-bold text-primary mb-0">${service.name}</h3>

            <span class="badge bg-success fs-6">$${service.price}</span>
            </div>

            <p class="card-text text-muted mt-2 mb-0">${service.description}</p>
        
        </div>
    </div>
    `;
    $("#servicesContainer").append(card);

}

for (let i = 0; i < services.length; i++) {
        displayService(services[i]);
}