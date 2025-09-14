

 let rangewidht = document.getElementById("width-range")
    let rangeheight = document.getElementById("height-range")
    let spanwidht =  document.querySelector(".width-value")
    let spanheight = document.querySelector(".height-value")
    let createbtn = document.querySelector(".create")
    let clearbtn = document.querySelector(".clear")
    let colorbtn = document.querySelector(".color-input")
    let ereasebtn = document.querySelector(".erease")
    let paintbtn = document.querySelector(".paint")
    let container2 = document.querySelector(".drawpart")



/*spanwidht = rangewidht.value 
griRow.style.background = colorbtn.value


createbtn.addlsiteevents("click" , ()=>{
    
    griRow = docementcreateelement("div")
    griRow.class.add("row")

  


    }
    
    
    })


*/



let events = { /**object fih hadou events (ce sont des mot cles) */
    mouse : {
        down : "mousedown",
        move : "mousemove",
        up : "mouseup"
    } , 
    touch : {
        down : "touchstart",
        move : "touchmove",
        up: "touchend"

    }

};


let deviceType= "";

let draw = false;
let erease = false;

const istouchedevice = ()=>{
    try{
        document.createEvent("TouchEvent")
        deviceType="touch";
        return true;
    }
    catch(e){
      deviceType="mouse"
      return false;
    }
}

console.log(istouchedevice())


istouchedevice();

let count = 0;
createbtn.addEventListener("click" ,()=>{
     //supprimer la derniere grid
     container2.innerHTML ="";

     //create grid (matrice)

    for(let i=0 ; i<rangeheight.value ; i++){

    griRow= document.createElement("div")
    griRow.classList.add("griRow")
    count+=1;

    for(let y=0 ; y<rangewidht.value ; y++){
    griCol= document.createElement("div")
    griCol.classList.add("griCol")
    count+=1;

    //give a unique if for all columns
    griCol.setAttribute("id" , `col${count}`)


    /**paint col carre  Event لما تضغط (mousedown أو touchstart)*/
       griCol.addEventListener((events[deviceType].down) , ()=>{
          draw =true;
        if(erease==true){
             griCol.style.backgroundColor ="transparent";
        }else{
            griCol.style.backgroundColor = colorbtn.value;

        }

    })


    griCol.addEventListener(events[deviceType].move , (e)=>{
          let elementId = document.elementFromPoint(
          !istouchedevice() ? e.clientX : e.touches[0].clientX,
          !istouchedevice() ? e.clientY : e.touches[0].clientY
        ).id;
        //call function bah nmdlha id 
        //!isTouchDevice() = mouse
        //isTouchDevice() = touch
        
            checker(elementId);




    })

          //Stop drawing quand nwkhr sob3i wla nwakher l mouse (up)
    griCol.addEventListener(events[deviceType].up , ()=>{
        draw=false;
        
    })



    griRow.appendChild(griCol)
} //termine the second for 

    container2.appendChild(griRow)


    }
});


function checker(elementId){

    let allboxes = document.querySelectorAll(".griCol") /**njib ga3 les caree */
    allboxes.forEach((e)=>{ /**nfout 3lihom ga3 */
        if(e.id == elementId){

            if(draw && !erease){
                e.style.backgroundColor = colorbtn.value;
            }else if (erease){
                 e.style.backgroundColor = "transparent"; // نمسحو

            }



        }

    })

}















   /*
      For eg if deviceType = "mouse"
      the statement for the event would be events[mouse].down which equals to mousedown
      if deviceType="touch"
      the statement for event would be events[touch].down which equals to touchstart
       */



clearbtn.addEventListener("click" , ()=>{
    container2.innerHTML="";
})

ereasebtn.addEventListener("click" , ()=>{
    erease=true;
    
})


paintbtn.addEventListener("click" , ()=>{
    erease=false;
    //draw=true;
    
})


///display in span 

rangeheight.addEventListener("input", ()=>{
    spanheight.innerHTML = rangeheight.value;
})

rangewidht.addEventListener("input", ()=>{
   spanwidht.innerHTML = rangewidht.value;
})



    window.onload = () => {
  rangeheight.value = 0;
  rangewidht.value = 0;
};






