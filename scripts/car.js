// 1. Use an Array of Objects (Requirement: Objects & Arrays)
const imageRecords = [
    { file: "repair1.jpg", desc: "Getting a tow" },
    { file: "repair2.jpg", desc: "Image of my car after it got hit and runned" },
    { file: "repair3.jpg", desc: "Post repair picture" },
    { file: "repair4.jpg", desc: "Our hands after changing the start motor" },
    { file: "repair5.jpg", desc: "Before headunit replacement" },
    { file: "repair6.jpg", desc: "After headunit replacement" },
    { file: "repair7.jpg", desc: "The new headunit in action" },
    { file: "repair8.jpg", desc: "Putting some emergency gas in friends car" },
];

const galleryContainer = document.getElementById('gallery-container');
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');

// 2. Named Function to open modal (Requirement: Multiple Functions)
function openModal(src) {
    modal.style.display = "block";
    modalImg.src = src;
}

// 3. Named Function to close modal
function closeModal() {
    modal.style.display = "none";
}

// 4. Build Gallery using Array Method (Requirement: Array Methods)
imageRecords.forEach(item => {
    const imgElement = document.createElement('img');
    imgElement.src = `images/modal/${item.file}`;
    imgElement.alt = item.desc;

    imgElement.width = 300;
    imgElement.height = 200;
    imgElement.loading = "lazy";

    imgElement.onclick = () => openModal(imgElement.src);
    galleryContainer.appendChild(imgElement);
});

// 5. Event Listeners
document.querySelector('.close-modal').onclick = closeModal;

window.onclick = function(event) {
    // Requirement: Conditional Branching
    if (event.target === modal) {
        closeModal();
    }
}