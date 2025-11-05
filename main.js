//change navbar style on scroll

window.addEventListener('scroll', () => {
  document.querySelector('nav').classList.toggle('window-scroll', window.scrollY > 0)
})

// show/hide faq answer

const faqs = document.querySelectorAll('.faq');

faqs.forEach(faq => {
  faq.addEventListener('click', () => {
    faq.classList.toggle('open')

    //change icon
    const icon = faq.querySelector('.faq__icon i');
    if (icon.className === 'uil uil-plus') {
      icon.className = "uil uil-minus";
    } else {
      icon.className = "uil uil-plus";
    }
  })
});


//show/hide nav menu

const menu = document.querySelector(".nav__menu");
const menuBtn = document.querySelector("#open-menu-btn");
const closeBtn = document.querySelector("#close-menu-btn");


menuBtn.addEventListener('click', () => {
  menu.style.display = "flex";
  closeBtn.style.display = "inline-block";
  menuBtn.style.display = "none";
})

// close nav menu
const closeNav = () => {
  menu.style.display = "none";
  closeBtn.style.display = "none";
  menuBtn.style.display = "inline-block";
}

closeBtn.addEventListener('click', closeNav)









var swiper = new Swiper(".mySwiper", {
slidesPerView: 1,
spaceBetween: 30,
pagination: {
  el: ".swiper-pagination",
  clickable: true,
},
//when width is >= 600px
breakpoints: {
  600: {
    slidesPerView: 2,
  }
}
});

// Select ALL videos with the class
const videos = document.querySelectorAll('.hover-video');

// Add event listeners to each video
videos.forEach(video => {
video.addEventListener('mouseenter', () => {
  video.play();
});

video.addEventListener('mouseleave', () => {
  video.pause();
  video.currentTime = 0; // Reset to start
});
});







const getStartedBtn = document.getElementById('getStartedBtn');
  const modal = document.getElementById('signupModal');
  const CloseBtn = document.getElementById('closeBtn');
  const signupForm = document.getElementById('signupForm');
  const successMessage = document.getElementById('successMessage');
  const errorMessage = document.getElementById('errorMessage');

  // Open modal
  getStartedBtn.addEventListener('click', () => {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
  });

  // Close modal
  CloseBtn.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
  });

  // Close modal when clicking outside
  modal.addEventListener('click', (e) => {
      if (e.target === modal) {
          modal.classList.remove('active');
          document.body.style.overflow = 'auto';
      }
  });

  // Form submission
  signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Hide previous messages
      successMessage.style.display = 'none';
      errorMessage.style.display = 'none';

      // Get form data
      const formData = new FormData(signupForm);
      const data = Object.fromEntries(formData);

      // Validate passwords match
      if (data.password !== data.confirmPassword) {
          errorMessage.textContent = 'Passwords do not match. Please try again.';
          errorMessage.style.display = 'block';
          return;
      }

      // Validate password length
      if (data.password.length < 8) {
          errorMessage.textContent = 'Password must be at least 8 characters long.';
          errorMessage.style.display = 'block';
          return;
      }

      // Validate terms acceptance
      if (!document.getElementById('terms').checked) {
          errorMessage.textContent = 'You must agree to the Terms of Service and Privacy Policy.';
          errorMessage.style.display = 'block';
          return;
      }

      // Store data (in a real application, this would be sent to a server)
      const userData = {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          dob: data.dob,
          occupation: data.occupation || 'Not provided',
          address: data.address || 'Not provided',
          propertyType: data.propertyType,
          newsletter: document.getElementById('newsletter').checked,
          registrationDate: new Date().toISOString()
      };

      console.log('User registered:', userData);

      // Show success message
      successMessage.style.display = 'block';
      
      // Reset form
      signupForm.reset();

      // In a real application, you would redirect to a dashboard or login page
      setTimeout(() => {
          alert('Welcome to Realtor_X! In a real application, you would be redirected to your dashboard.');
          modal.classList.remove('active');
          document.body.style.overflow = 'auto';
          successMessage.style.display = 'none';
      }, 2000);
  });

  // Real-time password confirmation validation
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');

  confirmPassword.addEventListener('input', () => {
      if (confirmPassword.value && password.value !== confirmPassword.value) {
          confirmPassword.setCustomValidity('Passwords do not match');
      } else {
          confirmPassword.setCustomValidity('');
      }
  });