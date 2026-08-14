import { photographsData } from "./data.js";


// Function to render the documents data
const currentPage = window.location.pathname.split("/").pop();
const photographsToDisplay = currentPage === "index.html" || currentPage === "" ? photographsData.slice(0, 3) : photographsData;
const photographsDataContainer = document.getElementById("photographsDataContainer");
photographsDataContainer.innerHTML = photographsToDisplay.map((document, index) => 
    `
    <div class="col-md-4 col-12">
        <div class="card w-100">
        <img src=${document.image} class="photograph-image" alt="Image" data-index="${index}" data-bs-toggle="modal" data-bs-target="#photographsModal">
        <div class="card-body">
            <div class="download-btn">
             <a href=${document.image} class="btn" download>Download Image</a>
            </div>
        </div>
        </div>
    </div>
    `
).join("");


// Event listener to zoom photos
function showDocumentDetailsModal(index) {
    const photographsObject = photographsToDisplay[index];
    document.getElementById("photographsDetailModal").innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <img src=${photographsObject.image} alt="Image">
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <a href=${photographsObject.image} class="btn btn-secondary" download>Download Image</a>
      </div>
    </div>
    `;
}

document.querySelectorAll(".photograph-image").forEach(button => {
    button.addEventListener("click", function() {
        const index = this.dataset.index;
        showDocumentDetailsModal(index);
    })
})
