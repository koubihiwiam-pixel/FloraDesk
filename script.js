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
        cartes.innerHTML += `<div class="carte">
                    <img src="${element.image}" alt="${element.name}">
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
    const result = await getData();
    data = result.plants;
    afficherData(data);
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
                afficherData(data);
            }
        })
    })
}
display();