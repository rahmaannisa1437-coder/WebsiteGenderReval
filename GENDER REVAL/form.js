// submit form
document.getElementById("eventForm").addEventListener("submit", function(e){

e.preventDefault()

let name = document.getElementById("name").value
let message = document.getElementById("message").value
let come = document.querySelector('input[name="come"]:checked')
let choice = document.querySelector('input[name="choice"]:checked')

if(name === "" || !come || !choice || message === ""){
alert("Please complete all fields!")
return
}

alert(
"Name: " + name +
"\nCome: " + come.value +
"\nChoice: " + choice.value +
"\nMessage: " + message
)

})

// bottom navigation click
function menuClick(menu){
alert(menu + " menu clicked")
}