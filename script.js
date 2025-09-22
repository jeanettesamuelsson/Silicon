
//Get accordion HTML list
var accordion = document.getElementsByClassName("accordion");
var i;


for (i = 0; i < accordion.length; i++) {
  accordion[i].addEventListener("click", function() {
    
    //Change the class to or remove active, change display to the answer class to show or hide
    this.classList.toggle("active");

    var answer = this.nextElementSibling;
    if (answer.style.display === "block") {
      answer.style.display = "none";
    } else {
      answer.style.display = "block";
    }
  });
} 


//Darkmode 

const darkmodeToggle = document.getElementById("darkmode-toggle");

darkmodeToggle.addEventListener("click" , function() {
    document.body.classList.toggle("darkmode");
});




