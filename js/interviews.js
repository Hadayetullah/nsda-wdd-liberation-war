import { interviewsData } from "./data.js";

// Function to render the interviews data
const currentPage = window.location.pathname.split("/").pop();
const interviewDataToDisplay = currentPage === "index.html" || currentPage === "" ? interviewsData.slice(0, 3) : interviewsData;
console.log(interviewDataToDisplay);
const interviewsDataContainer = document.getElementById("interviewsDataContainer");
interviewsDataContainer.innerHTML = interviewDataToDisplay.map((interview, index) => 
    `
    <div class="col-md-4 col-12">
          <div class="card w-100">
            <h5 class="card-title m-3">Interview of ${interview.interviewee}</h5>
            <iframe src=${interview.videoUrl} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <div class="card-body">
              <p class="card-text"><strong>Biological Details: </strong> quick example text to build on the card title and make up the bulk of the card’s
                content.</p>
              <button class="btn interview-details-btn" data-index=${index} data-bs-toggle="modal"
                data-bs-target="#interviewModal">Read more . . .</button>
            </div>
          </div>
        </div>
    `
).join("");

// Event listener for the "Read more" buttons of the interviews
function showInterviewDetailsModal(index) {
    const interviewObject = interviewDataToDisplay[index];
    document.getElementById("interviewDetailModal").innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h1 class="modal-title fs-5" id="interviewModalLabel">${interviewObject.interviewee}</h1>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <iframe src=${interviewObject.videoUrl} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        <p class="card-text mt-3">
          <strong class="fs-5">Biological Details: </strong>Lorem ipsum dolor sit amet consectetur adipisicing elit. At tempora quod consequuntur fugit aliquam reiciendis sed doloribus, nulla asperiores mollitia? Repellendus excepturi possimus commodi obcaecati dolores! Porro laudantium quos, vero necessitatibus similique adipisci provident quasi ea saepe illo mollitia explicabo id, voluptas consequuntur rerum dolorum ad voluptatum pariatur, iure magni maxime! Reprehenderit deleniti, cupiditate ullam error iure culpa possimus excepturi, accusantium ea illo totam? Obcaecati placeat quos rerum mollitia reprehenderit fuga est ratione facere assumenda. Asperiores iste sapiente quibusdam sunt quos ut, veniam, eligendi nobis consequuntur molestias excepturi quod ullam quisquam distinctio illum magni mollitia maiores facere pariatur? Nihil, accusamus.
        </p>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
      </div>
    </div>
    `;
}

document.querySelectorAll(".interview-details-btn").forEach(button => {
    button.addEventListener("click", function() {
        const index = this.dataset.index;
        showInterviewDetailsModal(index);
    })
})