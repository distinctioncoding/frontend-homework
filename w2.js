const form = document.querySelector("form");
const nameInput = document.querySelector("#name");
const numberInput = document.querySelector("#number");
const accountInput = document.querySelector("#account");
const formError = document.querySelector("#form-error");
const modal = document.querySelector("#modal");
const modalMessage = document.querySelector("#modal-message");
const closeModalBtn = document.querySelector("#close-modal");

function openModal(message) {
    modalMessage.textContent = message;
    modal.classList.remove("hidden");
}

function closeModal() {
    modal.classList.add("hidden");
}

closeModalBtn.addEventListener("click", closeModal);

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value;
    const number = numberInput.value;
    const account = accountInput.value;

    if (name === "" || number === "" || account === "") {
        openModal("All the information is required");
    } else {
        openModal("Create Success");
    }
});