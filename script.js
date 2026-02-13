let currentCategory = "";

function addPhoto(category) {
    currentCategory = category;
    document.getElementById("fileInput").click();
}

document.getElementById("fileInput").addEventListener("change", function(event) {

    let file = event.target.files[0];

    if (file) {
        let reader = new FileReader();

        reader.onload = function(e) {

            let img1 = document.createElement("img");
            img1.src = e.target.result;

            let img2 = document.createElement("img");
            img2.src = e.target.result;

            // Add to selected category
            document.getElementById(currentCategory).appendChild(img1);

            // Add to All Photos section
            document.getElementById("allGallery").appendChild(img2);
        };

        reader.readAsDataURL(file);
    }
});
