const photos = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg"
];

let currentIndex = 0;

function change() {
    const img = document.getElementById("photo");
    if (!img || photos.length === 0) return;

    currentIndex = (currentIndex + 1) % photos.length;
    img.src = photos[currentIndex];
}