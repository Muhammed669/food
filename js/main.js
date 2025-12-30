const rowBody = document.getElementById('rowBody');
const btns = document.querySelectorAll('.btns');
const loading = document.getElementById('loading')
async function getFood(kind = "pizza") {
    let data = await fetch(`https://forkify-api.herokuapp.com/api/search?q=${kind}`);
    let meals = await data.json();
    let ris = meals.recipes;
    display(ris); 
    loading.classList.add('d-none');
    // console.log(ris);
    }



function display(arr) {
    let box= "";
    for(let i = 0; i < arr.length; i++ ){
        box+= `

        <div class="col-md-4 my-5">
                    <div class="card ">
<div class="box-img">
    <img src="${arr[i].image_url}" class="card-img-top w-100 h-100" alt="...">
</div>
  <div class="card-body">
    <p class="card-text">${arr[i].title}</p>
  </div>
</div>
</div>
        `
    }
    rowBody.innerHTML = box
}
btns.forEach(function(btn){
  btn.addEventListener("click",function(){
   let mealName=btn.innerHTML.trim();
   getFood(mealName);
  //  console.log(mealName);
  })  
  // console.log(btn.innerHTML);
  })
getFood()