
const cartes = document.getElementById("cartes");

async function getData() {
    try {
        const response = await fetch("plants.json");
        return await response.json();

    } catch (error) {
        console.error("Une erreur est :", error);
    }
}
function afficherData(data) {
    if (!data || data.length === 0) {
        cartes.textContent = "Aucune plante trouvé !";
        return;
    }
    cartes.innerHTML = "";
    data.forEach(function (element) {
        let stockCritique = "";
        if (element.quantity <= 5) {
            stockCritique = `<span class="stock-critique">Stock critique</span>`
        }
        cartes.innerHTML += `<div class="carte">
                    <div class="image">
                    ${stockCritique}
                    <img src="${element.image}" alt="${element.name}"></div>
                    <div class="carte-body">
                        <span class="category">${element.category}</span>
                        <h3>${element.name}</h3>
                        <p>${element.scientificName}</p>
                        <div class="exposition"><span><i class="fa-regular fa-sun"></i> ${element.exposition}</span><span>${element.quantity} en
                                stock</span></div>
                        <div class="prix-ligne">
                            <div class="prix">${element.price} DH</div>
                            <div class="actions">
                            <button class="btn-update" data-id="${element.id}"><i class="fa-solid fa-pen"></i></button>
                            <button class="btn-delete" data-id="${element.id}"><i class="fa-solid fa-trash-can"></i></button></div>
                        </div>
                    </div>
                </div>`
    });
    supprimerPlante();
}
let data = [];
async function display() {
    const savedData = localStorage.getItem("plants");
    if (savedData !== null) {
        data = JSON.parse(savedData);
    } else {
        const result = await getData();
        data = result.plants;

        localStorage.setItem("plants", JSON.stringify(data));
    }
    afficherData(data);
    calculeKPI();
}

function getCategory() {
    const categorieFiltre = document.getElementById('categorie-filtre');
    const categorieDialog = document.getElementById('categorie-dialog');
    let option;
    let categorie = [];
    categorieFiltre.innerHTML = `<option value="">All categories</option>`;
    data.forEach((plant) => {
        if (!categorie.includes(plant.category)) {
            categorie.push(plant.category);
            option = document.createElement('option');
            option.textContent = plant.category;
            categorieFiltre.appendChild(option);

            option = document.createElement('option');
            option.textContent = plant.category;
            categorieDialog.appendChild(option);
        }
    })
}

function getExposition() {
    const exposition = document.getElementById('exposition');
    let expoTab = [];
    data.forEach((p) => {
        if (!expoTab.includes(p.exposition)) {
            expoTab.push(p.exposition);
            let option = document.createElement('option');
            option.textContent = p.exposition;
            exposition.appendChild(option);
        }
    })
}

function getWatering() {
    const irrigation = document.getElementById('irrigation');
    let watrTab = [];
    data.forEach((i) => {
        if (!watrTab.includes(i.watering)) {
            watrTab.push(i.watering);
            let option = document.createElement('option');
            option.textContent = i.watering;
            irrigation.appendChild(option);
        }
    })
}

function supprimerPlante() {
    const btnDelete = document.querySelectorAll('.btn-delete');
    btnDelete.forEach((btn) => {
        btn.addEventListener('click', function (e) {
            if (confirm("vous voulez vraiment supprimer ?")) {
                let idCart = e.currentTarget.dataset.id;
                data = data.filter(function (carte) {
                    return carte.id != idCart;
                });
                localStorage.setItem("plants", JSON.stringify(data));
                afficherData(data);
            }
        })
    })
}
function calculeKPI() {
    const references = document.getElementById('références');
    const stockTotal = document.getElementById('stock-total');
    const totalInventaire = document.getElementById('total-inventaire');
    let ref = data.filter((plant) => plant.quantity != 0);
    references.textContent = ref.length;

    let total = data.reduce((acc, plant) => acc + plant.quantity, 0)
    stockTotal.textContent = total;

    let prix = data.reduce((acc, plant) => acc + (plant.price * plant.quantity), 0);

    totalInventaire.textContent = `${prix} DH`;
}

display();
getCategory();
getExposition();
getWatering();