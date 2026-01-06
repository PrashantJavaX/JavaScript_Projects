// const url = 'https://picsum.photos/200/300';
// console.log(url);

const imageContainerEl = document.querySelector(".image-container");
const btnEl = document.querySelector(".btn");

btnEl.addEventListener("click", () => {
  imageNum = 8; // define number of images
  addNewImages(imageNum); // pass it to function
});

function addNewImages(imageNum) {
  for (let i = 0; i < imageNum; i++) {
    const newImgEl = document.createElement("img");
    newImgEl.src = `https://picsum.photos/300?random=${Math.floor(Math.random() * 2000)}`;
    imageContainerEl.appendChild(newImgEl);
  }
}
