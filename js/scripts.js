import { documentsData } from "./data.js";


// Function to render the documents data
const currentPage = window.location.pathname.split("/").pop();
const dataToDisplay = currentPage === "index.html" ? documentsData.slice(0, 3) : documentsData;
const documentsDataContainer = document.getElementById("documentsDataContainer");
documentsDataContainer.innerHTML = dataToDisplay.map((document, index) => 
    `
    <div class="col-md-4 col-12">
        <div class="card w-100">
        <img src=${document.image} class="card-img-top" alt="Image">
        <div class="card-body">
            <!-- <h5 class="card-title">Card title</h5> -->
            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s
            content.</p>
            <button class="btn document-details-btn" data-index="${index}" data-bs-toggle="modal" data-bs-target="#exampleModal">See Details</button>
        </div>
        </div>
    </div>
    `
).join("");


// Event listener for the "See Details" buttons
function showDocumentDetailsModal(index) {
    const documentObject = dataToDisplay[index];
    // console.log(documentObject);
    document.getElementById("documentDetailModal").innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h1 class="modal-title fs-5" id="exampleModalLabel">${documentObject.title}</h1>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <img src=${documentObject.image} alt="Image">
        <p class="card-text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. At tempora quod consequuntur fugit aliquam reiciendis sed doloribus, nulla asperiores mollitia? Repellendus excepturi possimus commodi obcaecati dolores! Porro laudantium quos, vero necessitatibus similique adipisci provident quasi ea saepe illo mollitia explicabo id, voluptas consequuntur rerum dolorum ad voluptatum pariatur, iure magni maxime! Reprehenderit deleniti, cupiditate ullam error iure culpa possimus excepturi, accusantium ea illo totam? Obcaecati placeat quos rerum mollitia reprehenderit fuga est ratione facere assumenda. Asperiores iste sapiente quibusdam sunt quos ut, veniam, eligendi nobis consequuntur molestias excepturi quod ullam quisquam distinctio illum magni mollitia maiores facere pariatur? Nihil, accusamus.
        </p>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <!-- <button type="button" class="btn btn-primary">Save changes</button> -->
      </div>
    </div>
    `;
}

document.querySelectorAll(".document-details-btn").forEach(button => {
    button.addEventListener("click", function() {
        const index = this.dataset.index;
        showDocumentDetailsModal(index);
    })
})


// Function to update the current time in the footer
document.getElementById("time").textContent = new Date();
