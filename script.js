const eggs = document.querySelectorAll('.egg');

function setOpen(egg, open) {
    egg.nextElementSibling.classList.toggle('show', open);  //show true?? show false??
    // adds class show to the selected egg
    egg.setAttribute('aria-expanded', open); //changes attribute to false or true
    console.log(open)
}

eggs.forEach(egg => {
    egg.addEventListener('click', () => {
        if (egg.classList.contains('wiggle')) return;   // ignore double clicks
        const wasOpen = egg.getAttribute('aria-expanded') === 'true'; //checks if selected egg's attribute is true 
        eggs.forEach(other => setOpen(other, false));   // one box at a time
        
        if (wasOpen) return; //if it was, end the function

        if (egg.classList.contains('hatched')) {
            setOpen(egg, true);
            return;
        }
        egg.classList.add('wiggle');
        setTimeout(() => {
            egg.classList.remove('wiggle');
            egg.classList.add('hatched');
            setTimeout(() => setOpen(egg, true), 300);
        }, 500);
    });
});