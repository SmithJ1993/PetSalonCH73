let salon = {
    Name: "Paws and Claws",
    Hours: {
        Open: "9:00 am",
        Close: "5:00 pm"
    },
    Phone: "123-456-7890",
    Address: {
        Street: "123 Main St",
        City: "San Diego",
        State: "CA",
        Zip: "92012"
    },
    DaysOpen: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
}   
function displaySalonInfo(){
    let salonInfo = document.getElementById("salon-info");
    salonInfo.innerHTML = `
    <strong>🏢 Salon:</strong> ${salon.Name}<br>
    <strong>📅 Days Open:</strong> ${salon.DaysOpen.join(", ")}<br>
    <strong>🕒 Hours:</strong> ${salon.Hours.Open} - ${salon.Hours.Close}<br>
    <strong>📞 Phone:</strong> ${salon.Phone}<br>
    <strong>📍 Address:</strong> ${salon.Address.Street},
    ${salon.Address.City}, ${salon.Address.State} ${salon.Address.Zip}
    `;
}
displaySalonInfo();

$("#changeModeBtn").click(function (){
    $("body").toggleClass("dark-mode");
});