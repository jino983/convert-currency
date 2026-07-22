let input=document.querySelector(".put")
let convertButton=document.querySelector(".convert") 
let result=document.querySelector(".result")
convertButton.addEventListener("click",function(){
    
let curr1=document.querySelector("#opt").value
let curr2=document.querySelector("#opti").value
    let amount=Number(input.value)
    

    if(curr1==="dzd" && curr2==="dollar"){ 
         let num=amount*220;
         result.textContent=num
        
    }
    if( curr1==="dzd" && curr2==="euro" ){let num=amount*260;result.textContent=num }
    if( curr1==="dollar" && curr2==="dzd" ){let num=amount/220;result.textContent=num }
    if( curr1==="dollar" && curr2==="euro" ){let num=amount*1.2;result.textContent=num }
    if( curr1==="euro" && curr2==="dzd" ){let num=amount/260;result.textContent=num }  
    if( curr1==="euro" && curr2==="dollar" ){let num=amount/1.2;result.textContent=num }
    if(curr1===curr2){result.textContent=amount}  
})
let resetbutton=document.querySelector(".reset")
resetbutton.addEventListener("click",function(){
    input.value=""
    result.textContent=""
})