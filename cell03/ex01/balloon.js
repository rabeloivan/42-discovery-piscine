const balloon = document.getElementById("balloon");
const colors = ["red", "green", "blue"];
let size = 200;
let colorIndex = 0;

function updateBalloon() {
	balloon.style.width = size + "px";
	balloon.style.height = size + "px";
	balloon.style.backgroundColor = colors[colorIndex];
}

function grow() {
	size += 10;
	if (size > 420) {
		size = 200;
	}
	colorIndex += 1;
	if (colorIndex > 2) {
		colorIndex = 0;
	}
	updateBalloon();
}

function shrink() {
	size -= 5;
	if (size < 200) {
		size = 200;
	}
	colorIndex -= 1;
	if (colorIndex < 0) {
		colorIndex = 2;
	}
	updateBalloon();
}

balloon.addEventListener("click", grow);
balloon.addEventListener("mouseleave", shrink);
