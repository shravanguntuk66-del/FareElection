let validVoters = ["VTR101","VTR102","VTR103","VTR104","VTR105"];
let voted = [];
let votes = {"Rahul Patil":0,"Sneha Deshmukh":0,"Amit Jadhav":0,"Priya Kulkarni":0};
let adminKey = "ADMIN123";

function checkVoter(){
  let voterId = document.getElementById("voterId").value.trim();
  let message = document.getElementById("message");
  
  if(voterId === ""){
    message.style.color = "red";
    message.innerText = "Please enter your Voter ID";
    return;
  }
  
  if(!validVoters.includes(voterId)){
    message.style.color = "red";
    message.innerText = "Invalid Voter ID";
    return;
  }
  
  if(voted.includes(voterId)){
    message.style.color = "red";
    message.innerText = "You have already voted";
    return;
  }
  
  document.getElementById("votingArea").style.display = "block";
  message.innerText = "";
}

function submitVote(){
  let voterId = document.getElementById("voterId").value.trim();
  let candidate = document.querySelector('input[name="candidate"]:checked');
  let message = document.getElementById("message");
  
  if(!candidate){
    message.style.color = "red";
    message.innerText = "Please select a candidate";
    return;
  }
  
  votes[candidate.value]++;
  voted.push(voterId);
  message.style.color = "green";
  message.innerText = "Vote submitted successfully";
  document.getElementById("votingArea").style.display = "none";
}

function toggleAdminPanel(){
  let panel = document.getElementById("adminPanel");
  panel.style.display = (panel.style.display === "block") ? "none" : "block";
}

function showResults(){
  let adminId = document.getElementById("adminId").value;
  if(adminId !== adminKey){
    alert("Invalid Admin ID");
    return;
  }
  document.getElementById("results").style.display = "block";
  document.getElementById("r1").innerText = votes["Rahul Patil"];
  document.getElementById("r2").innerText = votes["Sneha Deshmukh"];
  document.getElementById("r3").innerText = votes["Amit Jadhav"];
  document.getElementById("r4").innerText = votes["Priya Kulkarni"];
}