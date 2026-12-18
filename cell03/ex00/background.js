const button = document.getElementById("color-button");

function randomNumber() {
	return Math.floor(Math.random() * 256);
}

function changeBackground() {
	const red = randomNumber();
	const green = randomNumber();
	const blue = randomNumber();
	document.body.style.backgroundColor = "rgb(" + red + ", " + green + ", " + blue + ")";
}

button.addEventListener("click", changeBackground);
