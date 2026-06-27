async function submitData(){

const text=document.getElementById("input").value;

const arr=text
.split(/[\n,]+/)
.map(x=>x.trim())
.filter(x=>x.length);

try{

const response=await fetch("/bfhl",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

data:arr

})

});

if(!response.ok){

throw new Error("API Error");

}

const json=await response.json();

document.getElementById("output").textContent=
JSON.stringify(json,null,4);

}
catch(err){

document.getElementById("output").textContent=
err.message;

}

}