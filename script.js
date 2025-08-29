// const divTag = document.createElement("div");
// const textNode = document.createTextNode("Hello World");
// divTag.appendChild(textNode);
// const tagElement = document.getElementsByTagName("body");
// const bodyElement = tagElement[0];
// bodyElement.appendChild(divTag);

// const readDivTag = document.getElementsByTagName("div")[0];
// console.log(readDivTag);

// readDivTag.textContent = "Welcome to MSquare Programming Lesson";

// readDivTag.remove();

/* ----Event Listener---- */

// const buttonTag = document.getElementById("myButton");
// const imageArray = [
//   "https://images.unsplash.com/photo-1756370473190-4c41ddbd5e59?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8",
//   "https://images.unsplash.com/photo-1651732472423-4eb8ec93c365?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwfHx8ZW58MHx8fHx8",
//   "https://plus.unsplash.com/premium_photo-1678593494446-9a9319aca34b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDh8fHxlbnwwfHx8fHw%3D",
//   "https://images.unsplash.com/photo-1582454235031-7010df8eb904?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE5fHx8ZW58MHx8fHx8",
//   "https://plus.unsplash.com/premium_photo-1678257846137-3312f68d7a45?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8",
// ];

// const imageTag = document.getElementsByClassName("myImg")[0];
// const originalImage = imageTag.src;

// let counter = 0;
// buttonTag.addEventListener("click", function () {
//   if (counter === 5) {
//     imageTag.src = originalImage;
//     counter = 0;
//     return;
//   }
//   imageTag.src = imageArray[counter];
//   counter += 1;
//   console.log(counter);
// });

const buttonTag = document.getElementById("btn");
const imageTag = document.getElementsByClassName("myImg")[0];
const originalImage = imageTag.src;
const imageArray = [
  "https://pikaso.cdnpk.net/private/production/2236061213/render.jpeg?token=exp=1775001600~hmac=c9cab3234f3e69349f9e87d22c648031faf8f32202d55ccadb11b04601438e3b",
  "https://pikaso.cdnpk.net/private/production/1983303097/enhanced.jpg?token=exp=1775001600~hmac=9debb583bb71e324ff49ffe5926e0dfecae5ce3918bccb9af42b1ea4d75635a8&preview=1",
  "https://pikaso.cdnpk.net/private/production/1852360602/upload.png?token=exp=1775001600~hmac=90c9043008756eb6fab06178b06d10f8302517fb693184d75e21dfc3c41e06b6&preview=1",
  "https://pikaso.cdnpk.net/private/production/1959162578/render.jpeg?token=exp=1775001600~hmac=b34d1d3e2f394a102ce7f2fbbe730d7ebb2e88cead66c2b85e9ac690a5fb5ef2",
  "https://pikaso.cdnpk.net/private/production/1802822809/upload.png?token=exp=1775001600~hmac=2125cc3e0bd1401da6a6d0f72fd80737ddaaea6f865548f83521b7a919cb1db7",
  "https://pikaso.cdnpk.net/private/production/1802990675/enhanced-optimized.jpg?token=exp=1775001600~hmac=3b59186a44daf74e2dbccf099048d84226d2dc1681044d79b5264b76f6734893&preview=1",
  "https://pikaso.cdnpk.net/private/production/2009862018/upload.png?token=exp=1775001600~hmac=cc7251a41aed462322789e951842764352395cbaa1b45e455f2d3ed6d79723e3&preview=1",
  "https://pikaso.cdnpk.net/private/production/2053150311/render.png?token=exp=1775001600~hmac=39e58a8290c91a97edb6cc894e9843c39f5ee02bc5f69e23b2288218cce203a9",
];

let counter = 0;
const myFunction = () => {
  if (counter === 8) {
    imageTag.src = originalImage;
    counter = 0;
    return counter;
  }
  imageTag.src = imageArray[counter];
  counter += 1;
};

buttonTag.addEventListener("click", myFunction);
