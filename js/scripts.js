import { documentsData } from "./data.js";

const documentsDataContainer = document.getElementById("documentsDataContainer");
documentsDataContainer.innerHTML = documentsData.map((document) => 
    `
    <div class="col-md-4 col-12">
        <div class="card w-100">
        <img src=${document.image} class="card-img-top" alt="Image">
        <div class="card-body">
            <!-- <h5 class="card-title">Card title</h5> -->
            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s
            content.</p>
            <a href="#" class="btn">See Details</a>
        </div>
        </div>
    </div>
    `
).join("");