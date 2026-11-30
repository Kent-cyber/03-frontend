async function  chargerDiapo() {
   
   try {
    const response = await fetch("./assets/listeobjets.json");
    if (response.status != 200) {
        throw new Error("Error http : " + response.status);
    }

    const data = await response.json();
    console.log(data);

    // Générer diapo
    genererDiapo(data);

   } catch (error) {

    console.error("erreur de chargement : ", error);
    
   }  
}

chargerDiapo();

const wrap = document.querySelector(".carousel-inner");
const wrapbtn = document.querySelector(".carousel-indicators");

function genererDiapo(_data) {

    for (let i = 0; i < _data.length; i++) {
        // const element = _data[i];
        const myButton = document.createElement("button");
        myButton.setAttribute("data-bs-target","#diaporama");
        myButton.setAttribute("data-bs-slide-to", i);

        if (i === 0) {
            myButton.className = "active";
        }

        wrapbtn.appendChild(myButton);
    
    }

    for (let i = 0; i < _data.length; i++) {
        const objet = _data[i];
        const mySlide = document.createElement("div");

        mySlide.className = "carousel-item";

        if (i === 0) {
            mySlide.classList.add("active");
        }

        const myImg = document.createElement("img");
        myImg.setAttribute("src", `./assets/img/${objet.id}.jpg`);
        myImg.className = "d-block w-100";
        myImg.setAttribute("alt", objet.alt);

        const myCaption = document.createElement("div");
        myCaption.className = "carousel-caption d-none d-md-block";
        const myCartouche = document.createElement("div");
        myCartouche.className = "filet";
        myCaption.appendChild(myCartouche);
        myCartouche.setAttribute("style", "background-color: rgba(10, 10, 10, 0.5); border-radius: 12px; padding: 5px;")
        const myTitle = document.createElement("h5");
        myTitle.textContent = objet.titre;
        const myParagraph = document.createElement("p");
        myParagraph.textContent = objet.alt;

        myCartouche.appendChild(myTitle);
        myCartouche.appendChild(myParagraph);

        mySlide.appendChild(myImg);
        mySlide.appendChild(myCaption);

        wrap.appendChild(mySlide);
    }
}
