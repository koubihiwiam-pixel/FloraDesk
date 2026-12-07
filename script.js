

const cartes = document.getElementById("cartes");
const btnSave = document.querySelector('.btn-save');
const btnModify = document.querySelector('.btn-modify');
const dialog = document.querySelector('#ajouterPlante');
const btnAdd = document.getElementById('add');
const nom = document.getElementById('nom');
const nomScientifique = document.getElementById('nom-scientifique');
const categorieForm = document.getElementById('categorie-dialog');
const exposition = document.getElementById('exposition');
const quantite = document.getElementById('quantite');
const price = document.getElementById('price');
const url = document.getElementById('url');
const irrigation = document.getElementById('irrigation');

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
    // modifierPlant();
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

function addPlant() {
    const regexNom = /^[A-Za-zÀ-ÿ\s'-]{3,}$/;
    const regexScientifique = /^[A-Za-zÀ-ÿ\s'-]{3,}$/;
    const regexQuantite = /^\d+$/;
    const regexPrix = /^[0-9]+(\.[0-9]{1,2})?$/;
    const regexUrl = /^https?:\/\/.+$/;
    if (
        !regexNom.test(nom.value.trim()) ||
        !regexScientifique.test(nomScientifique.value.trim()) ||
        !regexQuantite.test(quantite.value.trim()) ||
        !regexPrix.test(price.value.trim()) ||
        !regexUrl.test(url.value.trim())
    ) {
        alert("Veuillez vérifier les informations saisies.");
        return;
    }

    let newPlant = {
        id: Date.now(),
        name: nom.value.trim(),
        scientificName: nomScientifique.value.trim(),
        category: categorieForm.value,
        exposition: exposition.value,
        quantity: Number(quantite.value.trim()),
        price: Number(price.value.trim()),
        image: url.value.trim(),
        irrigation: irrigation.value
    };

    data.push(newPlant);
    localStorage.setItem('plants', JSON.stringify(data));
    Swal.fire({
        position: "top",
        icon: "success",
        title: "ajouté avec succes",
        showConfirmButton: false,
        timer: 1500
    });
    afficherData(data);
    calculeKPI();
    nom.value = "";
    nomScientifique.value = "";
    quantite.value = "";
    price.value = "";
    url.value = "";
    dialog.close();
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

function modifierPlant() {


    let update;
    const regexNom = /^[A-Za-zÀ-ÿ\s'-]{3,}$/;
    const regexScientifique = /^[A-Za-zÀ-ÿ\s'-]{3,}$/;
    const regexQuantite = /^\d+$/;
    const regexPrix = /^[0-9]+(\.[0-9]{1,2})?$/;
    const regexUrl = /^https?:\/\/.+$/;


    cartes.addEventListener('click', function (e) {
        let btn = e.target.closest('.btn-update');
        if (!btn) return;

        let idCart = btn.dataset.id;
        update = data.find((plant) => plant.id == idCart);

        dialog.showModal();
        btnSave.style.display = 'none';
        btnModify.style.display = 'block'
        nom.value = update.name;
        nomScientifique.value = update.scientificName;
        categorieForm.value = update.category;
        exposition.value = update.exposition;
        quantite.value = update.quantity;
        price.value = update.price;
        url.value = update.image;
        irrigation.value = update.watering;
    });
    btnModify.addEventListener('click', function () {
        if (
            !regexNom.test(nom.value.trim()) ||
            !regexScientifique.test(nomScientifique.value.trim()) ||
            !regexQuantite.test(quantite.value.trim()) ||
            !regexPrix.test(price.value.trim()) ||
            !regexUrl.test(url.value.trim())
        ) {
            alert("Veuillez vérifier les informations saisies.");
            return;
        }
        update.name = nom.value.trim();
        update.scientificName = nomScientifique.value.trim();
        update.category = categorieForm.value;
        update.exposition = exposition.value;
        update.quantity = Number(quantite.value.trim());
        update.price = Number(price.value.trim());
        update.image = url.value.trim();
        update.watering = irrigation.value;

        localStorage.setItem("plants", JSON.stringify(data));
        dialog.close();
        afficherData(data);
        calculeKPI();
    });

}

function calculeKPI() {
    const references = document.getElementById('références');
    const stockTotal = document.getElementById('stock-total');
    const totalInventaire = document.getElementById('total-inventaire');
    let ref = data.filter((plant) => plant.quantity > 0);
    references.textContent = ref.length;

    let total = data.reduce((acc, plant) => acc + plant.quantity, 0)
    stockTotal.textContent = total;

    let prix = data.reduce((acc, plant) => acc + (plant.price * plant.quantity), 0);

    totalInventaire.textContent = `${prix} DH`;
}

function filtres() {
    let recherche = document.getElementById("search");
    let categorie = document.getElementById("categorie-filtre");
    let tri = document.getElementById("tri");

    let resultat = data.filter(plante => {
        let searchFiltre = plante.name.toLowerCase().includes(recherche.value.toLowerCase()) || plante.scientificName.toLowerCase().includes(recherche.value.toLowerCase());
        let CategorieFiltre = categorie.value === "" || plante.category === categorie.value;
        return searchFiltre && CategorieFiltre;
    });
    if (tri.value == "az") {
        resultat.sort((a, b) => a.name.localeCompare(b.name))
    }
    else if (tri.value == "za") {
        resultat.sort((a, b) => b.name.localeCompare(a.name))
    }
    else if (tri.value == "prix-croissant") {
        resultat.sort((a, b) => a.price - b.price)
    }
    else if (tri.value == "prix-desc") {
        resultat.sort((a, b) => b.price - a.price)
    }
    else if (tri.value == "stock") {
        resultat.sort((a, b) => a.quantity - b.quantity);
    }
    afficherData(resultat);


}

async function getCordonneeVille(ville) {
    if (!ville) {
        return null;
    }
    let res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&format=json`);
    let data = await res.json();
    if (!data.results || data.results.length === 0) {
        throw new Error("Ville introuvable !");
    }

    let latitude = data.results[0].latitude;
    let longitude = data.results[0].longitude;

    return { latitude, longitude };
}

async function fetchMeteo(latitude, longitude) {
    let resMeteo = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=precipitation,temperature_2m,weather_code,wind_speed_10m`);
    let dataMeteo = await resMeteo.json();
    if (!resMeteo.ok) {
        throw new Error("Erreur lors de la récupération de la météo");
    }

    return dataMeteo;
}

async function afficherMeteo(ville) {
    try {
        let coordonnees = await getCordonneeVille(ville);

        let meteo = await fetchMeteo(
            coordonnees.latitude,
            coordonnees.longitude
        );


        let current = meteo.current;
        let infos = getInfosMeteo(current.weather_code);

        document.getElementById("etatCiel").textContent = infos.etat;

        document.getElementById("conseil-message").textContent = infos.conseil;
        document.getElementById("nomVille").textContent = ville + ", Maroc";

        document.getElementById("tempValeur").innerHTML =
            `${current.temperature_2m}<sup>°C</sup>`;

        document.querySelector("#vent").textContent =
            current.wind_speed_10m + " km/h";

        document.querySelector("#precipitation").textContent =
            current.precipitation + " mm";

    } catch (error) {
        console.log(error);
        alert("Impossible de récupérer la météo de cette ville.");
    }
}
function getInfosMeteo(code) {

    let etat, conseil;

    if (code === 0) {
        etat = "Ensoleillé";
        conseil = "Temps ensoleillé : surveiller l'humidité du sol.";

    } else if (code <= 3) {
        etat = "Nuageux";
        conseil = "Maintenir un arrosage adapté aux besoins des plantes.";

    } else if ([45, 48].includes(code)) {
        etat = "Brouillard";
        conseil = "Vérifier l'humidité du sol avant d'arroser.";

    } else if ([51, 53, 55, 56, 57].includes(code)) {
        etat = "Bruine";
        conseil = "Réduire l'arrosage et surveiller le sol.";

    } else if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        etat = "Pluie";
        conseil = "Réduire ou suspendre l'arrosage.";

    } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
        etat = "Neige";
        conseil = "Protéger les plantes sensibles au froid.";

    } else if ([95, 96, 99].includes(code)) {
        etat = "Orage";
        conseil = "Suspendre l'arrosage et vérifier le drainage.";

    } else {
        etat = "Conditions inconnues";
        conseil = "Surveiller l'humidité du sol.";
    }

    return { etat, conseil };
}



document.getElementById("villeMeteo").addEventListener("change", function () {

    let ville = this.value;

    if (ville !== "") {
        afficherMeteo(ville);
    }

});


btnAdd.addEventListener('click', function () {
    nom.value = "";
    nomScientifique.value = "";
    quantite.value = "";
    price.value = "";
    url.value = "";
    btnSave.style.display = 'block';
    btnModify.style.display = 'none';
    dialog.showModal();
})
document.getElementById("search").addEventListener("input", filtres);
document.getElementById("categorie-filtre").addEventListener("change", filtres);
document.getElementById("tri").addEventListener("change", filtres);
btnSave.addEventListener('click', addPlant);
display();
getCategory();
getExposition();
getWatering();
modifierPlant();
getCordonneeVille();