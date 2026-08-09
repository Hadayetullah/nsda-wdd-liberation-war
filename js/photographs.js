import { photographsData } from "./data.js";


// Function to render the documents data
const currentPage = window.location.pathname.split("/").pop();
const documentDataToDisplay = currentPage === "index.html" || currentPage === "" ? photographsData.slice(0, 3) : photographsData;
const photographsDataContainer = document.getElementById("photographsDataContainer");
photographsDataContainer.innerHTML = documentDataToDisplay.map((document, index) => 
    `
    <div class="col-md-4 col-12">
        <div class="card w-100">
        <img src=${document.image} class="card-img-top" alt="Image">
        <div class="card-body">
            <div class="download-btn">
             <a href=${document.image} class="btn" download>Download Image</a>
            </div>
        </div>
        </div>
    </div>
    `
).join("");
