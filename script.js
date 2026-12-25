// Display the selected thumbnail in the large preview area.
function upDate(previewPic) {
    console.log("upDate event triggered");
    console.log("Alt text:", previewPic.alt);
    console.log("Image source:", previewPic.src);

    const previewArea = document.getElementById("image");

    previewArea.textContent = previewPic.alt;
    previewArea.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Restore the preview area to its original text and background.
function undo() {
    console.log("undo event triggered");

    const previewArea = document.getElementById("image");

    previewArea.style.backgroundImage = "url('')";
    previewArea.textContent = "Hover over an image below to display here";
}

// Add keyboard focus to every figure after the page has loaded.
function addTabindex() {
    console.log("Page load event triggered: adding tabindex to gallery figures");

    const figures = document.querySelectorAll(".gallery figure");

    for (let i = 0; i < figures.length; i++) {
        figures[i].setAttribute("tabindex", "0");
    }
}

// Run addTabindex when the page finishes loading.
window.onload = addTabindex;
