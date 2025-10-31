const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");

imageInput.addEventListener("change", function (event) {
    const file = event.target.files[0];

    if (file) {
        const reader = new FileReader();

        reader.addEventListener("load", function (e) {
            preview.src = e.target.result;
            preview.style.display = "block"; 
        });

        reader.readAsDataURL(file);
    } else {
        preview.style.display = "none";
        preview.src = "";
    }
});