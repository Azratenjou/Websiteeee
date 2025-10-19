// You can remove the mousemove event and cursor elements if you're only using CSS cursors
// But if you want to keep them for some reason, ensure they don't conflict

const navLinks = document.querySelectorAll('nav ul li a');
const header = document.querySelector('header');

// Sticky Navigation (unchanged from your original code)
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
});

// Smooth scrolling for navigation links (unchanged)
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - header.offsetHeight,
                behavior: 'smooth'
            });
        }
    });
});

// EmailJS setup - Replace with your own IDs
emailjs.init('YOUR_USER_ID');  // Your EmailJS User ID

const canvas = document.getElementById('templateCanvas');
const ctx = canvas.getContext('2d');
const form = document.getElementById('customizeForm');
const stickerInput = document.getElementById('sticker');
const addStickerButton = document.getElementById('addSticker');
const customTextInput = document.getElementById('customText');
const addTextButton = document.getElementById('addText');
const uploadImageInput = document.getElementById('uploadImage');

// Function to add sticker (image) to canvas
addStickerButton.addEventListener('click', () => {
    const stickerURL = stickerInput.value;
    if (stickerURL) {
        const img = new Image();
        img.src = stickerURL;
        img.onload = () => {
            ctx.drawImage(img, 100, 100, 100, 100);  // Position and size; adjust as needed
        };
    }
});

// Function to add text to canvas
addTextButton.addEventListener('click', () => {
    const text = customTextInput.value;
    if (text) {
        ctx.font = '30px Arial';
        ctx.fillStyle = 'white';
        ctx.fillText(text, 50, 50);  // Position; adjust as needed
    }
});


uploadImageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target.result;
            img.onload = () => {
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);  // Draw on canvas
            };
        };
        reader.readAsDataURL(file);
    }
});

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
   
    const canvasDataURL = canvas.toDataURL('image/png');  // This captures the customized template
    
    // Prepare data to send
    const templateParams = {
        to_email: 'YOUR_EMAIL_ADDRESS',  // Your email to receive submissions
        from_name: 'PhoTech Customer',
        message: document.getElementById('comments').value,  // Comments
        design_preview: canvasDataURL,  // Send the canvas as an image string
        sticker: stickerInput.value,  // Include sticker URL if used
    };
    
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
        .then((response) => {
            alert('Design submitted successfully! We\'ll review it and get back to you.');
            // Clear the form or canvas if needed
            canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
            form.reset();
        }, (error) => {
            alert('Oops! Something went wrong. Please try again. Error: ' + JSON.stringify(error));
        });
});