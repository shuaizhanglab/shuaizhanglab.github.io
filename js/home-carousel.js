const carousel = document.querySelector("[data-home-carousel]");
const track = carousel.querySelector(".home-carousel__track");
const pages = carousel.querySelector("[data-pages]");
const indicators = Array.from(pages.querySelectorAll("button"));
const previous = carousel.querySelector("[data-previous]");
const next = carousel.querySelector("[data-next]");

let current = 0;
let requested = null;
let scrollTimer;

function visibleSlide() {
    return Math.min(indicators.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
}

function updateIndicator() {
    const active = visibleSlide();
    if (active === current) return;

    indicators[current].removeAttribute("aria-current");
    indicators[active].setAttribute("aria-current", "true");
    current = active;
}

function finishScroll() {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
        requested = null;
        updateIndicator();
    }, 160);
}

function showSlide(index) {
    requested = (index + indicators.length) % indicators.length;
    track.scrollTo({ left: track.clientWidth * requested });
    finishScroll();
}

function stepSlides(direction) {
    showSlide((requested ?? visibleSlide()) + direction);
}

previous.addEventListener("click", () => stepSlides(-1));
next.addEventListener("click", () => stepSlides(1));
indicators.forEach((button, index) => button.addEventListener("click", () => showSlide(index)));

track.addEventListener("scroll", () => {
    updateIndicator();
    finishScroll();
}, { passive: true });

track.addEventListener("pointerdown", () => {
    requested = null;
}, { passive: true });

track.addEventListener("keydown", (event) => {
    switch (event.key) {
        case "ArrowLeft":
            stepSlides(-1);
            break;
        case "ArrowRight":
            stepSlides(1);
            break;
        case "Home":
            showSlide(0);
            break;
        case "End":
            showSlide(indicators.length - 1);
            break;
        default:
            return;
    }
    event.preventDefault();
});

updateIndicator();
previous.hidden = false;
next.hidden = false;
pages.hidden = false;
