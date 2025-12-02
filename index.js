document.querySelector("#btn-group").addEventListener("click", () => {
  const name = document.querySelector("#name").value.trim();
  const phone = document.querySelector("#phone").value.trim();
  const dulux = document.querySelector("#dulux").value.trim();


  if (name === "") {
    alert("Name is required");
    return;
  }
  if (phone === "") {
    alert("Phone number is required");
    return;
  } else if (!/^\d{10,11}$/.test(phone)) {
    alert("Phone number is invalid");
    return;
  }

  if (dulux === "") {
    alert("Dulux account is required");
    return;
  } else if (!/^[a-zA-Z0-9]{5,15}$/.test(dulux)) {
    alert("Dulux account is invalid");
    return;
  } 

  alert("Form submitted successfully!");
});

document.querySelector("#sign-in-link").addEventListener("click", (e) => {
  e.preventDefault();
  alert("Redirecting to sign in page...");
});
