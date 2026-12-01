const quoteBox = document.querySelector('.quote');
const introBox = document.querySelector('.intro');
const quoteBtn = document.getElementById('quoteBtn');
const highlightBtn = document.getElementById('highlightBtn');

const quoteChoices = [
	'"Every crash is just another takeoff waiting to happen."',
	'"Leadership is not about commanding and it is about connecting."',
	'"Progress is never linear; small steps build resilience."'
];
let quoteIndex = 0;

function swapQuote() {
	quoteIndex= (quoteIndex + 1) % quoteChoices.length;
	quoteBox.textContent = quoteChoices[quoteIndex];
}

let highlighted = false

function highlightIntro() {
	if (!highlighted) {
	  	introBox.style.backgroundColor = 'var(--frame)';
	  	 introBox.style.padding = '1rem';
	    introBox.style.borderRadius = '12px';
	  } else {
	    introBox.style.backgroundColor = 'transparent';
	    introBox.style.padding = '0';
	    introBox.style.borderRadius = '0';
	  }
	  highlighted = !highlighted;
}

if (quoteBtn) quoteBtn.addEventListener('click', swapQuote);
if (highlightBtn) highlightBtn.addEventListener('click', highlightIntro);