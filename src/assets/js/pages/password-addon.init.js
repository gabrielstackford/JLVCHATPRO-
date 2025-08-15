/*
Template Name: JLV Chat Pro - Responsive Bootstrap 5 Chat App
Author: Axion AI
Website: https://axionai.com/
Contact: support@axionai.com
File: password addon Js File
*/

// password addon
document.getElementById('password-addon').addEventListener('click', function () {
	var passwordInput = document.getElementById("password-input");
	if (passwordInput.type === "password") {
		passwordInput.type = "text";
	} else {
		passwordInput.type = "password";
	}
});
