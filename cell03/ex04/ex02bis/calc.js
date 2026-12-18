const form = $("#calculator");
const left = $("#left");
const operator = $("#operator");
const right = $("#right");

function calculate(event) {
	event.preventDefault();
	if (!/^\d+$/.test(left.val()) || !/^\d+$/.test(right.val())) {
		alert("Error :(");
		return;
	}
	if ((operator.val() === "/" || operator.val() === "%") && Number(right.val()) === 0) {
		alert("It's over 9000!");
		console.log("It's over 9000!");
		return;
	}
	const a = Number(left.val());
	const b = Number(right.val());
	let res;
	if (operator.val() === "+") {
		res = a + b;
	} else if (operator.val() === "-") {
		res = a - b;
	} else if (operator.val() === "*") {
		res = a * b;
	} else if (operator.val() === "/") {
		res = a / b;
	} else if (operator.val() === "%") {
		res = a % b;
	}
	alert(res);
	console.log(res);
}

function remind() {
	alert("Please, use me...");
}

form.on("submit", calculate);
setInterval(remind, 30000);
