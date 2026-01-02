console.log("javascript");


const greenButton = document.querySelector('.green');
console.log(greenButton);

const body = document.querySelector('body');
console.log(body);

greenButton.addEventListener('click', function() {
        body.style.backgroundColor = "green";
})