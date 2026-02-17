document.getElementById("quizForm").addEventListener("submit",async e=>{
e.preventDefault();

const data = {
technical:document.querySelectorAll('input[name="technical"]:checked').length,
creative:document.querySelectorAll('input[name="creative"]:checked').length,
social:document.querySelectorAll('input[name="social"]:checked').length,
business:document.querySelectorAll('input[name="business"]:checked').length
};

const res = await fetch("/submit",{
method:"POST",
headers:{ "Content-Type":"application/json" },
body:JSON.stringify(data)
});

const result = await res.json();

if(result.error){
alert(result.error);
return;
}

// store result for dashboard
localStorage.setItem("career",JSON.stringify(result));

window.location="result.html";
});
