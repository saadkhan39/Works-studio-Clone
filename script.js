function loco() {
  const scroll = new LocomotiveScroll({
    el: document.querySelector(".main"),
    smooth: true,
  });
  let footer = document.querySelector(".footer h4 , .footer i ");
  footer.addEventListener("click", function () {
    scroll.scrollTo(0);
  });
}
loco();

function loader() {
  let tl = gsap.timeline();
  tl.to(".yellow1", {
    top: "-100%",
    duration: 0.7,
    delay: 0.5,
    ease: "expo.out",
  });
  tl.from(
    ".yellow2",
    {
      top: "100%",
      duration: 0.7,
      delay: 0.5,
      ease: "expo.out",
    },
    "anim"
  );
  tl.to(
    ".loader h1",
    {
      delay: 0.6,
      duration: 0.7,
      color: "black",
    },
    "anim"
  );
  tl.to(".loader", {
    opacity: 0,
  });
  tl.to(".loader", {
    display: "none",
  });
}
loader();

function page2Animation() {
  let elems = document.querySelectorAll(".elem");
  let page2 = document.querySelector(".page2");
  elems.forEach(function (e) {
    e.addEventListener("mouseenter", function () {
      let bgimg = e.getAttribute("data-img");
      page2.style.backgroundImage = `url(${bgimg})`;
    });
  });
}
page2Animation();
