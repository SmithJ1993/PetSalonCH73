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
    
    // save to local storage
    localStorage.setItem("serviceKey", JSON.stringify(service));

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

