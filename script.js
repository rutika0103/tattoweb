let menuToggle = document.querySelector('.menuToggle');
let header = document.querySelector('header');
let section = document.querySelector('section');
// let section = document.getElementsByTagName('*');


menuToggle.onclick = function () {
    header.classList.toggle('active')
    section.classList.toggle('active')
}

const slides = document.querySelectorAll('.slide');

// console.log(slides)

let counter = 0;
// console.log(i)



slides.forEach((slide, index) => {
    slide.style.left = `${index * 100}%`

});

const goPrev = () => {
    counter--
    slideImg()
}
const goNext = () => {
    counter++ 
    slideImg()
}


const slideImg = () => {
    for (let i = 0; i < slides.length; i++) {
        if (counter >= slides.length) {
            slides.forEach(slide => {
                slide.style.transform = `translateX(-${counter * 0}%)`
            });
        } else {
            slides.forEach(slide => {
                slide.style.transform = `translateX(-${counter * 100}%)`
            });
        }
    }
}
// const slideImg = () => {
//     for (let i = 0; i < slides.length; i++) {
//         if (counter >= slides.length) {
//             slides.forEach(slide => {
//                 slide.style.transform = `translateX(-${counter * 0}%)`
//             });
//         } else {
//             slides.forEach(slide => {
//                 slide.style.transform = `translateX(-${counter * 100}%)`
//             });
//         }
//     }
// }


// setInterval(() => {
    // if (counter < 2) {
    //     console.log(counter++)
    //     slides.forEach((slide, index) => {
    //         slide.style.left = `${index * 100}%`
    //         slide.style.transform = `translateX(-${counter * 100}%)`
    //     });
    // } 
    
    // else {
    //     console.log(counter--)
    //     slides.forEach((slide, index) => {
    //         slide.style.left = `${index * 100}%`
    //         slide.style.transform = `translateX(-${counter * 100}%)`
    //     }); 
    // }
// }, 2000);

(function () {
    const content = document.getElementById('headerContent');
    const items = content.children;
    const itemCount = items.length;

    // Clone items for infinite scroll
    for (let i = 0; i < itemCount; i++) {
      content.appendChild(items[i].cloneNode(true));
    }

    const itemHeight = items[0].offsetHeight;
    let currentIndex = 0;
    let currentPosition = 0;
    let isPaused = false;
    const pauseDuration = 2000; // 2 second pause at each item
    const scrollSpeed = 1; // pixels per frame

    function scrollStep() {
      if (isPaused) return;

      currentPosition += scrollSpeed;
      content.style.transform = `translateY(-${currentPosition}px)`;

      if (currentPosition >= (currentIndex + 1) * itemHeight) {
        isPaused = true;
        currentIndex++;
        if (currentIndex >= itemCount) {
          // Reset for infinite loop
          currentPosition = 0;
          currentIndex = 0;
          content.style.transform = `translateY(0px)`;
        }

        // Pause before next scroll
        setTimeout(() => {
          isPaused = false;
          requestAnimationFrame(scrollStep);
        }, pauseDuration);
      } else {
        requestAnimationFrame(scrollStep);
      }
    }

    window.onload = () => {
      requestAnimationFrame(scrollStep);
    };
  })();

const bookBtn = document.getElementById('bookAppointmentBtn');
const popup = document.getElementById('appointmentPopup');
const closeBtn = popup.querySelector('.close-btn');
