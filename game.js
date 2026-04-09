const params = new URLSearchParams(window.location.search);
const dessertKey = params.get("dessert");

console.log("Dessert key:", dessertKey);

const desserts = {
    muffin:{ title:"Strawberry Muffin", ingredients:["egg","flour","strawberries","sugar"] },
    macaron:{ title:"Macaron", ingredients:["flour","sugar","egg"] },
    baobun:{ title:"Baobun", ingredients:["flour","milk","sugar"] },
    crossaint:{ title:"Croissant", ingredients:["butter","flour","sugar","milk"] },
    pancake:{ title:"Pancake", ingredients:["flour","egg","milk","sugar"] },
    loaf:{ title:"Loaf", ingredients:["flour","egg","sugar","butter"] },
    cinnamonroll:{ title:"Cinnamon Roll", ingredients:["flour","sugar","butter","cinnamon"] },
    baguette:{ title:"Baguette", ingredients:["flour","milk"] },
    pie:{ title:"Pie", ingredients:["flour","sugar","butter","strawberries"] }
};

const dessert = desserts[dessertKey];

if (!dessert) {
    alert("Invalid dessert!");
    window.location.href = "recipes.html";
}

let dropped = [];

function startGame(ingredients){
    const container = document.getElementById("ingredients");

    ingredients.forEach(item => {
        const img = document.createElement("img");
        img.src = item + ".png";
        img.id = item;
        img.draggable = true;

        img.addEventListener("dragstart", e =>{
            e.dataTransfer.setData("id", item);
        });

        container.appendChild(img);
    });

    const bowl = document.getElementById("bowl");
    bowl.addEventListener("dragover", e => e.preventDefault());

    bowl.addEventListener("drop", e => {
        const id = e.dataTransfer.getData("id");

        if(!dropped.includes(id)){
            dropped.push(id);
        }

        if(dropped.length === dessert.ingredients.length){
            shakeMixer(() => {
                shakeMixer(showDessert);
            });
        }
    });
}

function shakeMixer(callback){
    const mixer = document.getElementById('mixer');
    const bowl = document.getElementById('bowl');

    bowl.style.display = "none";

    mixer.style.display = 'block';
    mixer.classList.add('shake');

    setTimeout(() => {
        mixer.style.display = 'none';
        mixer.classList.remove('shake');
        callback();
    }, 1000);
}

function showDessert(){
    const dessertImage = document.getElementById("dessert");
    const messageDiv = document.getElementById("message");

    dessertImage.classList.remove("flatten");
    dessertImage.src = dessertKey + ".png";
    dessertImage.style.display = "block";

    if(Math.random() <= 0.1){
        dessertImage.classList.add("flatten");
        messageDiv.textContent = "Oh no! Your pastry collapsed!";
    }
}
startGame(dessert.ingredients);