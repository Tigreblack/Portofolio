document.addEventListener("DOMContentLoaded", function() {
    const stmgButton = document.getElementById("STMG");
    stmgButton.addEventListener("click", function() {
        window.navigateWithLoading("../Vienne_Select_screen/Vienne/STMG.html", {
            bg: "https://cdn-s-www.ledauphine.com/images/6645F9FB-D337-4CDF-8A7A-388E7EC8ED3C/NW_raw/la-situation-actuelle-est-inadmissible-et-dangereuse-sur-la-ligne-lyon-valence-selon-l-association-des-usagers-des-ter-de-la-vallee-du-rhone-photo-le-dl-jean-baptiste-bornier-1709663646.jpg",
            title: "Landing on STMG.html",
            vehicle: "../Vienne_Select_screen/Vienne/loading/STMG/train.png",
            from: "Saint-Rambert", to: "Ella Fitzgerald", dep: "7h09", arr: "7h50",
            barColor: "#a855f7", barBg: "#1a0030", speed: 30
        });
    });
});

document.addEventListener("DOMContentLoaded", function() {
    const btsButton = document.getElementById("BTSSIO");
    btsButton.addEventListener("click", function() {
        window.navigateWithLoading("../Vienne_Select_screen/Vienne/BTSSIO.html", {
            bg: "../Vienne_Select_screen/Vienne/loading/BTS%20SIO/sainte-colombe.jpeg",
            title: "Landing on BTS_SIO.html",
            vehicle: "../Vienne_Select_screen/Vienne/loading/BTS%20SIO/train.png",
            from: "Vienne", to: "Sainte-Colombe", dep: "13h38", arr: "13h51",
            barColor: "#a855f7", barBg: "#1a0030", speed: 30
        });
    });
});

document.addEventListener("DOMContentLoaded", function() {
    const stagesButton = document.getElementById("stages");
    stagesButton.addEventListener("click", function() {
        window.location.href = "../STAGE_CV.html";
    });
});

let TxtRotate = function (el, toRotate, period) {
	this.toRotate = toRotate;
	this.el = el;
	this.loopNum = 0;
	this.period = parseInt(period, 10) || 2000;
	this.txt = "";
	this.tick();
	this.isDeleting = false;
  };

  TxtRotate.prototype.tick = function () {
	let i = this.loopNum % this.toRotate.length;
	let fullTxt = this.toRotate[i];

	if (this.isDeleting) {
	  this.txt = fullTxt.substring(0, this.txt.length - 1);
	} else {
	  this.txt = fullTxt.substring(0, this.txt.length + 1);
	}

	this.el.innerHTML = '<span class="wrap">' + this.txt + "</span>";

	let that = this;
	let delta = 300 - Math.random() * 100;

	if (this.isDeleting) {
	  delta /= 2;
	}

	if (!this.isDeleting && this.txt === fullTxt) {
	  delta = this.period;
	  this.isDeleting = true;
	} else if (this.isDeleting && this.txt === "") {
	  this.isDeleting = false;
	  this.loopNum++;
	  delta = 500;
	}

	setTimeout(function () {
	  that.tick();
	}, delta);
  };

  window.onload = function () {
	let elements = document.getElementsByClassName("txt-rotate");
	for (let i = 0; i < elements.length; i++) {
	  let toRotate = elements[i].getAttribute("data-rotate");
	  let period = elements[i].getAttribute("data-period");
	  if (toRotate) {
		new TxtRotate(elements[i], JSON.parse(toRotate), period);
	  }
	}
  };

document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    const sections = gsap.utils.toArray('.container_timeline');

    sections.forEach((section) => {
        gsap.set(section.querySelector('.timeline-content'), {
            opacity: 0,
            y: 50
        });
        gsap.to(section.querySelector('.timeline-content'), {
            scrollTrigger: {
                trigger: section,
                start: "top center",
                end: "center center",
                toggleActions: "play none none reverse"
            },
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out"
        });
    });
});
