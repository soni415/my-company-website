const form = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name === '' || email === '' || message === '') {
        alert('Please fill in all fields!');
        return;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email!');
        return;
    }


    const contactMessage = {
        name: name,
        email: email,
        message: message,
        date: new Date().toLocaleString()
    };


    const storedMessages =
        JSON.parse(localStorage.getItem('contactMessages')) || [];


    storedMessages.push(contactMessage);


    localStorage.setItem(
        'contactMessages',
        JSON.stringify(storedMessages)
    );

    successMsg.textContent = `Thank you, ${name}! Your message has been sent.`;

    form.reset();
});


document.addEventListener('DOMContentLoaded', function () {
    const messages =
        JSON.parse(localStorage.getItem('contactMessages')) || [];

    console.log('Stored contact messages:', messages);
});

function validateEmail(email) {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
}
