const form = document.getElementById("calculator");
const left = document.getElementById("left");
const operator = document.getElementById("operator");
const right = document.getElementById("right");

function calculate(event) {
	event.preventDefault();
	if (!/^\d+$/.test(left.value) || !/^\d+$/.test(right.value)) {
		alert("Error :(");
		return;
	}
	if ((operator.value === "/" || operator.value === "%") && Number(right.value) === 0) {
		alert("It's over 9000!");
		console.log("It's over 9000!");
		return;
	}
	const a = Number(left.value);
	const b = Number(right.value);
	let res;
	if (operator.value === "+") {
		res = a + b;
	} else if (operator.value === "-") {
		res = a - b;
	} else if (operator.value === "*") {
		res = a * b;
	} else if (operator.value === "/") {
		res = a / b;
	} else if (operator.value === "%") {
		res = a % b;
	}
	alert(res);
	console.log(res);
}

function remind() {
	alert("Please, use me...");
}

form.addEventListener("submit", calculate);
setInterval(remind, 30000);
