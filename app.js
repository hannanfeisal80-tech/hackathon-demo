// Sample data for demo
let alumni = [
{id:1,name:"Aisha Bello",cohort:"2021",skills:"Teaching, Curriculum Design",email:"aisha@example.com"},
{id:2,name:"Fatima Kone",cohort:"2020",skills:"Web Dev, Project Mgmt",email:"fatima@example.com"},
{id:3,name:"Zainab Ali",cohort:"2022",skills:"Mentoring, Public Speaking",email:"zainab@example.com"}
];
let opportunities = [
{id:1,type:"Mentorship",title:"Frontend Mentor Needed",desc:"Looking for guidance in React",user:"Aisha Bello"}
];
let groups = [
{id:1,name:"Cohort 2021",desc:"Space for Cohort 2021 alumni",members:15},
{id:2,name:"Women in Tech",desc:"Support network for tech careers",members:42}
];
let events = [
{id:1,title:"Alumni Networking Night",date:"Nov 15, 2025",attendees:23},
{id:2,title:"Mentorship Workshop",date:"Nov 22, 2025",attendees:18}
];
let currentUser = null;

// Auth
function login(){
const name = document.getElementById('name').value.trim();
const email = document.getElementById('email').value.trim();
if(!name||!email){alert("Please fill name and email");return}
currentUser = {
name,
email,
cohort:document.getElementById('cohort').value,
skills:document.getElementById('skills').value
};
localStorage.setItem('sisterlink_user',JSON.stringify(currentUser));
document.getElementById('authScreen').classList.add('hidden');
document.getElementById('appScreen').classList.remove('hidden');
renderAll();
}

function logout(){
localStorage.removeItem('sisterlink_user');
location.reload();
}

function checkAuth(){
const user = localStorage.getItem('sisterlink_user');
if(user){
currentUser = JSON.parse(user);
document.getElementById('authScreen').classList.add('hidden');
document.getElementById('appScreen').classList.remove('hidden');
renderAll();
}
}

// Tabs
function showTab(tab){
document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('active'));
document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
document.getElementById(tab).classList.add('active');
event.target.classList.add('active');
}

// Render functions
function renderAll(){
renderAlumni();
renderOpportunities();
renderGroups();
renderMentorship();
renderEvents();
}

