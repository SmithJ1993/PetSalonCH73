// Selector ..... Action
// Triggering a function when the button is clicked
$("#triggerEventBtn").click(function() {
    // Your code here
    alert("Hello! You clicked the button.");
});
$("#hideP").click(function() {
    $("p").hide();
});
$("#showP").click(function() {
    $("p").show();
});
$("#toggleP").click(function() {
    $("p").toggle();
});
$("#changePText").click(function() {
    $("p").html(" <i> Hello Class! </i> ");
});
$("#applyCSS").click(function() {
    $("p")
    .css("border", "solid 1px red")
    .css("padding", "10px")
});
$("#applyCSSClass").click(function() {
    $("p").addClass("text-uppercase")
});