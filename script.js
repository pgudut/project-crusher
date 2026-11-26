let start_game = false;
const score=document.getElementById("score") 
let cpressure = 0
const current= document.getElementById("current")
const hit= document.getElementById("hit")
const limit= document.getElementById("limit")
const stand= document.getElementById("stand")
let max= 0
let npressure= 0
let point=0
const need= document.getElementById("need")
document.getElementById("start").addEventListener("click",start)
hit.disabled=true;
stand.disabled=true;
function start(){
    hit.disabled=false;
    stand.disabled=false;
    max= Math.floor((Math.random()*30)+10)
        npressure= Math.floor((Math.random()* max )+1);
        cpressure=0
        stand.addEventListener("click", submit)
        current.innerText="Current Pressure:\n"+ cpressure;
        limit.innerText="Limit:" + max;
        need.innerText="Needed Pressure:\n???";
}
function hitted(){
    cpressure=cpressure + Math.floor((Math.random()*10)+1)
    current.innerText="Current Pressure:\n"+ cpressure;
}
document.getElementById("hit").addEventListener("click",hitted)
document.getElementById("stand").addEventListener("click",submit)
function submit(){
     if (cpressure < npressure){
                point -= 1
                
                
                hit.disabled=true;
                stand.disabled=true;
                need.innerText="Outside Pressure:\n"+ npressure;
                score.innerText="Score:"+point;
                return
        
            }
            if (cpressure > max){
                point -= 1
            
              
                
                hit.disabled=true;
                stand.disabled=true;
                need.innerText="Outside Pressure:\n"+ npressure;
                score.innerText="Score:"+point;
                return
            }   
            else{
                need.innerText="Outside Pressure:\n"+ npressure;
                hit.disabled=true;
                stand.disabled=true;
                point +=1
                need.innerText="Outside Pressure:\n"+ npressure;
                score.innerText="Score:"+point;
                
                return
            }
        
}