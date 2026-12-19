const photos = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg",
    "images/photo5.jpg",
    "images/photo6.jpg",
    "images/photo7.jpg",
    "images/photo8.jpg",
    "images/photo9.jpg",
    "images/photo10.jpg",
    "images/photo11.jpg"
];

let currentIndex = 0;

function change() {
    const img = document.getElementById("photo");
    if (!img || photos.length === 0) return;

    currentIndex = (currentIndex + 1) % photos.length;
    img.src = photos[currentIndex];
}