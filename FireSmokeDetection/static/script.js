/* =====================================
   FIRE & SMOKE ALARM DASHBOARD JS
===================================== */



// ===============================
// LIVE DATE AND TIME
// ===============================

function updateDateTime(){

    let now = new Date();

    document.getElementById("datetime").innerHTML =
        now.toLocaleString();

}


setInterval(updateDateTime,1000);

updateDateTime();






// ===============================
// SENSOR GAUGE UPDATE
// ===============================


function updateGauge(id,value){

    let gauge = document.getElementById(id);


    let percent = Math.min(value,100);


    gauge.style.background =
    `conic-gradient(
        #38bdf8 ${percent}%,
        #334155 ${percent}%
    )`;


    gauge.innerHTML =
    Math.round(value);

}





// ===============================
// CHART JS
// ===============================


let chart = new Chart(

document.getElementById("sensorChart"),

{


type:"line",


data:{


labels:[],


datasets:[


{

label:"Temperature",

data:[],

borderWidth:2

},



{

label:"Smoke",

data:[],

borderWidth:2

},



{

label:"Gas",

data:[],

borderWidth:2

},



{

label:"CO",

data:[],

borderWidth:2

}



]


},



options:{


responsive:true,


scales:{


y:{

beginAtZero:true

}


}



}



}

);







function updateChart(temp,smoke,gas,co){


let time =
new Date()
.toLocaleTimeString();



chart.data.labels.push(time);



chart.data.datasets[0]
.data.push(temp);


chart.data.datasets[1]
.data.push(smoke);


chart.data.datasets[2]
.data.push(gas);


chart.data.datasets[3]
.data.push(co);





// keep last 10 records


if(chart.data.labels.length>10){


chart.data.labels.shift();



chart.data.datasets.forEach(

d=>d.data.shift()

);


}



chart.update();



}







// ===============================
// ALARM SOUND
// ===============================


let alarm =
document.getElementById("alarmAudio");



function startAlarm(){

alarm.play()
.catch(()=>{

console.log("Audio permission required");

});


}



function stopAlarm(){


alarm.pause();

alarm.currentTime=0;


}



document
.getElementById("stopAlarm")
.onclick=function(){

stopAlarm();

};








// ===============================
// FIRE PREDICTION
// ===============================



function predictFire(){



let temp =
Number(document.getElementById("temperature").value);



let smoke =
Number(document.getElementById("smoke").value);



let gas =
Number(document.getElementById("gas").value);



let co =
Number(document.getElementById("co").value);






// Update values


document.getElementById("tempValue")
.innerHTML=temp+" °C";


document.getElementById("smokeValue")
.innerHTML=smoke;


document.getElementById("gasValue")
.innerHTML=gas;


document.getElementById("coValue")
.innerHTML=co;





// Update circles


updateGauge(
"tempGauge",
temp
);


updateGauge(
"smokeGauge",
smoke
);


updateGauge(
"gasGauge",
gas
);


updateGauge(
"coGauge",
co
);







let prediction =
document.getElementById("prediction");


let confidence =
document.getElementById("confidence");


let status =
document.getElementById("alarmStatus");





let fire=false;





// Simple ML-style rule


if(

temp>=60 ||

smoke>=70 ||

gas>=70 ||

co>=50

)

{


fire=true;

}





if(fire){


prediction.innerHTML=
"🔥 FIRE DETECTED";


confidence.innerHTML=
"Confidence : 95%";


prediction.className=
"fire";



status.innerHTML=
"🔥 FIRE ALERT";


status.className=
"alarm";



startAlarm();



addHistory(
temp,
smoke,
gas,
co,
"FIRE",
"95%"
);



}

else{


prediction.innerHTML=
"✅ SAFE";


confidence.innerHTML=
"Confidence : 98%";



prediction.className=
"safe";



status.innerHTML=
"SYSTEM SAFE";


status.className="";



addHistory(
temp,
smoke,
gas,
co,
"SAFE",
"98%"
);



}






updateChart(
temp,
smoke,
gas,
co
);



}









// ===============================
// HISTORY TABLE
// ===============================



function addHistory(
temp,
smoke,
gas,
co,
result,
confidence
){



let table =
document.getElementById("historyTable");



let row =
table.insertRow(0);



row.innerHTML=`

<td>
${new Date()
.toLocaleTimeString()}
</td>


<td>${temp}</td>


<td>${smoke}</td>


<td>${gas}</td>


<td>${co}</td>


<td>${result}</td>


<td>${confidence}</td>


`;



}
