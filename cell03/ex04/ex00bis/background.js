const button = $("#color-button");

function randomNumber() {
	return Math.floor(Math.random() * 256);
}

function changeBackground() {
	const red = randomNumber();
	const green = randomNumber();
	const blue = randomNumber();
	$("body").css("background-color", "rgb(" + red + ", " + green + ", " + blue + ")");
}

button.on("click", changeBackground);
