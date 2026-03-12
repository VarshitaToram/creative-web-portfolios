function validateForm(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;

if(name=="" || email==""){
alert("Please fill all required fields");
return false;
}

if(!email.includes("@")){
alert("Please enter a valid email");
return false;
}

alert("Message sent successfully");
return true;

}


function addTask(){

let input=document.getElementById("taskInput");
let text=input.value;

if(text===""){
alert("Enter a task");
return;
}

let li=document.createElement("li");
li.textContent=text;

let del=document.createElement("button");
del.textContent="Delete";

del.onclick=function(){
li.remove();
}

li.appendChild(del);

document.getElementById("taskList").appendChild(li);

input.value="";

}