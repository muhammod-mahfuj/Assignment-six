
function bringPetCate () {
    fetch("https://openapi.programming-hero.com/api/peddy/categories")
     .then(res => res.json())
     .then(data => categoriesButton(data.categories))
     .catch(error => console.log(error));
}

function categoriesButton (categories) {
    const btnContainer =  document.getElementById("categoryBtns");
   

    for (let cate of categories) {
        const buttonContainer = document.createElement("div");
        
        buttonContainer.innerHTML=`<button id="btn-${cate.id}"
          onclick="categoriesItem('${cate.category}', '${cate.id}')" 
          class="btn btn-outline cateBtn">
            <img src=${cate.category_icon}/>
            ${cate.category} 
        </button>
        `
 
        btnContainer.append(buttonContainer);
    }
    

}
const categoriesItem = (category,id) => {
    
   fetch(`https://openapi.programming-hero.com/api/peddy/category/${category}`)
     .then(res => res.json())
     .then(data => {
        removeActiveBtn();

        const activebtn = document.getElementById(`btn-${id}`);
        activebtn.classList.add("active");

        displayAllData(data.data)
    })
     .catch(error => console.log(error));

};

const bringAllPet = () => {
   fetch('https://openapi.programming-hero.com/api/peddy/pets')
    .then( res => res.json())
    .then( data => displayAllData(data.pets))
    .catch( error => console.log(error))
} 

const displayAllData = (datas) => {
    const cardContainer =  document.getElementById('dataloaddiv');
    cardContainer.innerHTML = "";
    
    
   if (datas.length == 0){
    cardContainer.classList.remove('grid');
    cardContainer.innerHTML = `
       <div class="min-h-screen flex flex-col gap-4 justify-center items-center">
         <img src="./assets/images/error.webp"/>
         <h2 class="font-bold text-4xl">No Information Available</h2>
         <p>There is no data availabe . please try again</p>
       </div>
    `;
    return;
   }else {
    cardContainer.classList.add('grid');
   }


 for (let data of datas) {
    const div = document.createElement("div");

    div.classList = 'card bg-base-100  shadow-xl'
    div.innerHTML =   `
          <figure>
              <img
              src=${data.image}
              alt=${data.category}/>
          </figure>
          <div class="card-body p-6">
              <h2 class="card-title">${data.pet_name}</h2>
              <p class="flex"><img src='./assets/images/breed.png'/>Breed :  ${data.breed === undefined ||data.breed === null ? "NOt Found" : data.breed} </p>
              <p class="flex"><img src='./assets/images/birth.png'/>Birth :  ${data.date_of_birth === undefined ||data.date_of_birth === null ? "NOt Found" : data.date_of_birth}</p>
              <p class="flex"><img src='./assets/images/gender.png'/>Gender :  ${data.gender === undefined ||data.gender === null ? "NOt Found" : data.gender}</p>
              <p class="flex"><img src='./assets/images/price.png'/>price :  ${data.price === undefined ||data.price === null ? "NOt Found" : data.price}</p>


              <div class="card-actions justify-end mt-5 justify-between">

                <button class="btn" onclick='adoptbutton("${data.image}")' ><i class="fa-regular fa-thumbs-up"></i></button>
                <button id="adoptbtn" class="btn btn-outline">Adopt</button>
                <button onclick='loadData("${data.petId}")' class="btn btn-outline">Details</button>
              </div>
          </div>
    `
   cardContainer.append(div)
 }
 
}
const loadData = async (id) => {
    
    const url = `https://openapi.programming-hero.com/api/peddy/pet/${id}`;

    const res = await fetch(url);
    const data = await res.json();
    detailsOfCard(data.petData)
} 

const detailsOfCard = (animal) => {
    
    const cardDetails = document.getElementById("container");
    document.getElementById("showTheModal").click();

    cardDetails.innerHTML =    `
            <div>
                <img class="w-full" src="${animal.image}" alt="picture of animal">
            </div>
            <div>
                <h3 class="font-bold text-2xl mb-2">${animal.pet_name}</h3>
                <div id="detailsP">
                    <p><img src="./assets/images/breed.png" alt="">Breed : ${animal.breed === undefined ||animal.breed === null ? "NOt Found" : animal.breed} </p>
                    <p><img src="./assets/images/gender.png" alt="">Gender : ${animal.gender === undefined ||animal.gender === null ? "NOt Found" : animal.gender} </p>
                    <p><img src="./assets/images/breed.png" alt="">vaccinated_status :   ${animal.vaccinated_status === undefined ||animal.vaccinated_status === null ? "NOt Found" : animal.vaccinated_status} </p>
                    <p><img src="./assets/images/birth.png" alt="">Birth : ${animal.date_of_birth === undefined ||animal.date_of_birth === null ? "NOt Found" : animal.date_of_birth} </p>
                    <p><img src="./assets/images/price.png" alt="">Price : ${animal.price === undefined ||animal.price === null ? "NOt Found" : animal.price} </p>
                </div>
            </div>
            <div>
                <h5 class="font-bold text-2xl mb-2">Details Information</h5>
                <p>${animal.pet_details}</p>
            </div>
    `
}

const removeActiveBtn = () => {
    const buttons = document.getElementsByClassName("cateBtn");
    for (let btn of buttons) {
      btn.classList.remove("active");
    }
}






bringPetCate();
bringAllPet();