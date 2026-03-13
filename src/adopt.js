
function adoptbutton (Informations) {
     
     
    const loadDiv = document.getElementById("adoptedAnimalPhoto");

        const div =document.createElement("div")

        div.innerHTML=` 
            <img class="" src="${Informations}"/>
        `
       loadDiv.append(div)
  };
  
