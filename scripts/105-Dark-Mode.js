$("#resumeContainer").hide();

$(".knowMoreBtn").click(function (){
    console.log("Know More Button Clicked");
    $("#resumeContainer").slideToggle(500);
});
$("#changeModeBtn").click(function (){
    $("body").toggleClass("dark-mode");
});