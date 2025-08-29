
document.addEventListener("DOMContentLoaded", () => {
  
  const hamburgerButton = document.querySelector(".nav-toggle")
  const mobileMenu = document.querySelector(".nav-menu")


  if (hamburgerButton && mobileMenu) {
    
    hamburgerButton.addEventListener("click", () => {
      mobileMenu.classList.toggle("nav-active")
      hamburgerButton.classList.toggle("active") 
    })

   
    const allNavigationLinks = document.querySelectorAll(".nav-link")
    allNavigationLinks.forEach((singleLink) => {
      singleLink.addEventListener("click", () => {
        mobileMenu.classList.remove("nav-active") 
        hamburgerButton.classList.remove("active") 
      })
    })
  }


  const allFaqItems = document.querySelectorAll(".faq-item")

  allFaqItems.forEach((currentFaqItem) => {
    const questionButton = currentFaqItem.querySelector(".faq-question")

    
    if (questionButton) {
      questionButton.addEventListener("click", () => {
        
        allFaqItems.forEach((otherFaqItem) => {
          if (otherFaqItem !== currentFaqItem) {
            otherFaqItem.classList.remove("active")
          }
        })

        
        currentFaqItem.classList.toggle("active")
      })
    }
  })

 
  const galleryImages = document.querySelectorAll(".gallery-item")
  const lightboxOverlay = document.getElementById("lightbox")
  const lightboxMainImage = document.getElementById("lightbox-image")
  const lightboxImageCaption = document.getElementById("lightbox-caption")
  const lightboxCloseButton = document.querySelector(".lightbox-close")

  
  if (galleryImages.length > 0 && lightboxOverlay) {
   
    galleryImages.forEach((singleGalleryItem) => {
      singleGalleryItem.addEventListener("click", () => {
     
        const fullSizeImageUrl = singleGalleryItem.getAttribute("data-image")

      
        const imageOverlay = singleGalleryItem.querySelector(".gallery-overlay")
        const imageTitle = imageOverlay ? imageOverlay.querySelector("h3").textContent : ""
        const imageDescription = imageOverlay ? imageOverlay.querySelector("p").textContent : ""

        
        lightboxMainImage.src = fullSizeImageUrl
        lightboxImageCaption.innerHTML = `<h3>${imageTitle}</h3><p>${imageDescription}</p>`

       
        lightboxOverlay.style.display = "block"
      })
    })

 
    if (lightboxCloseButton) {
      lightboxCloseButton.addEventListener("click", () => {
        lightboxOverlay.style.display = "none"
      })
    }

    
    lightboxOverlay.addEventListener("click", (clickEvent) => {
      if (clickEvent.target === lightboxOverlay) {
        lightboxOverlay.style.display = "none"
      }
    })

    
    document.addEventListener("keydown", (keyEvent) => {
      if (keyEvent.key === "Escape" && lightboxOverlay.style.display === "block") {
        lightboxOverlay.style.display = "none"
      }
    })
  }

  
  const appointmentBookingForm = document.getElementById("appointmentForm")
  const appointmentConfirmationMessage = document.getElementById("confirmationMessage")

  if (appointmentBookingForm) {
    appointmentBookingForm.addEventListener("submit", (submitEvent) => {
      
      submitEvent.preventDefault()

     
      const studentFullName = document.getElementById("fullName").value.trim()
      const studentEmail = document.getElementById("email").value.trim()
      const studentPhoneNumber = document.getElementById("phone").value.trim()
      const studentIdNumber = document.getElementById("studentId").value.trim()
      const selectedAppointmentType = document.getElementById("appointmentType").value
      const requestedDate = document.getElementById("preferredDate").value
      const requestedTime = document.getElementById("preferredTime").value
      const hasGivenConsent = document.getElementById("consent").checked


      if (!studentFullName) {
        alert("Please enter your full name so we know who you are.")
        return
      }

      if (!studentEmail) {
        alert("Please enter your email address so we can contact you.")
        return
      }

      if (!studentEmail.includes("@techspire.edu")) {
        alert("Please use your Techspire College email address for verification.")
        return
      }

      if (!studentPhoneNumber) {
        alert("Please enter your phone number for appointment reminders.")
        return
      }

      if (!studentIdNumber) {
        alert("Please enter your student ID for our records.")
        return
      }

      if (!selectedAppointmentType) {
        alert("Please select what type of appointment you need.")
        return
      }

      if (!requestedDate) {
        alert("Please select your preferred appointment date.")
        return
      }

      if (!requestedTime) {
        alert("Please select your preferred appointment time.")
        return
      }

      if (!hasGivenConsent) {
        alert("Please consent to receive appointment reminders so we can keep you updated.")
        return
      }

     
      appointmentBookingForm.style.display = "none"
      appointmentConfirmationMessage.style.display = "block"
    })
  }

 
  const generalContactForm = document.getElementById("contactForm")
  const contactSuccessMessage = document.getElementById("contactConfirmation")

  if (generalContactForm) {
    generalContactForm.addEventListener("submit", (submitEvent) => {

      submitEvent.preventDefault()


      const senderName = document.getElementById("name").value.trim()
      const senderEmail = document.getElementById("contactEmail").value.trim()
      const messageSubject = document.getElementById("subject").value
      const messageContent = document.getElementById("message").value.trim()


      if (!senderName) {
        alert("Please tell us your name so we know who's contacting us.")
        return
      }

      if (!senderEmail) {
        alert("Please provide your email address so we can respond to you.")
        return
      }

      if (!messageSubject) {
        alert("Please select a subject so we can direct your message properly.")
        return
      }

      if (!messageContent) {
        alert("Please write a message telling us how we can help you.")
        return
      }

  
      generalContactForm.style.display = "none"
      contactSuccessMessage.style.display = "block"
    })
  }

  
  const appointmentDatePicker = document.getElementById("preferredDate")
  if (appointmentDatePicker) {
    
    const todaysDate = new Date().toISOString().split("T")[0]

    
    appointmentDatePicker.setAttribute("min", todaysDate)
  }

  
  const userLoginForm = document.getElementById("loginForm")

  if (userLoginForm) {
    userLoginForm.addEventListener("submit", (submitEvent) => {
    
      submitEvent.preventDefault()

      clearAllErrorMessages()

     
      const userEmail = document.getElementById("email").value.trim()
      const userPassword = document.getElementById("password").value.trim()

      let hasValidationErrors = false

     
      if (!userEmail) {
        showErrorMessage("emailError", "Please enter your email address.")
        hasValidationErrors = true
      } else if (!isValidEmailFormat(userEmail)) {
        showErrorMessage("emailError", "Please enter a valid email address.")
        hasValidationErrors = true
      } else if (!userEmail.includes("@techspire.edu")) {
        showErrorMessage("emailError", "Please use your Techspire College email address.")
        hasValidationErrors = true
      }


      if (!userPassword) {
        showErrorMessage("passwordError", "Please enter your password.")
        hasValidationErrors = true
      } else if (userPassword.length < 6) {
        showErrorMessage("passwordError", "Password must be at least 6 characters long.")
        hasValidationErrors = true
      }

      
      if (!hasValidationErrors) {
        alert("Login successful! Welcome back to SEWA.")
        
        window.location.href = "index.html"
      }
    })
  }


  const userSignupForm = document.getElementById("signupForm")

  if (userSignupForm) {
    userSignupForm.addEventListener("submit", (submitEvent) => {
   
      submitEvent.preventDefault()

      
      clearAllErrorMessages()

      const userFullName = document.getElementById("fullName").value.trim()
      const userEmail = document.getElementById("signupEmail").value.trim()
      const userStudentId = document.getElementById("studentId").value.trim()
      const userPassword = document.getElementById("signupPassword").value.trim()
      const confirmPassword = document.getElementById("confirmPassword").value.trim()
      const yearOfStudy = document.getElementById("yearOfStudy").value
      const hasAgreedToTerms = document.getElementById("agreeTerms").checked

      let hasValidationErrors = false

      if (!userFullName) {
        showErrorMessage("fullNameError", "Please enter your full name.")
        hasValidationErrors = true
      } else if (userFullName.length < 2) {
        showErrorMessage("fullNameError", "Please enter your complete name.")
        hasValidationErrors = true
      }

      
      if (!userEmail) {
        showErrorMessage("signupEmailError", "Please enter your email address.")
        hasValidationErrors = true
      } else if (!isValidEmailFormat(userEmail)) {
        showErrorMessage("signupEmailError", "Please enter a valid email address.")
        hasValidationErrors = true
      } else if (!userEmail.includes("@techspire.edu")) {
        showErrorMessage("signupEmailError", "Please use your Techspire College email address.")
        hasValidationErrors = true
      }

    
      if (!userStudentId) {
        showErrorMessage("studentIdError", "Please enter your student ID.")
        hasValidationErrors = true
      } else if (userStudentId.length < 5) {
        showErrorMessage("studentIdError", "Please enter a valid student ID.")
        hasValidationErrors = true
      }

     
      if (!userPassword) {
        showErrorMessage("signupPasswordError", "Please create a password.")
        hasValidationErrors = true
      } else if (userPassword.length < 8) {
        showErrorMessage("signupPasswordError", "Password must be at least 8 characters long.")
        hasValidationErrors = true
      } else if (!isStrongPassword(userPassword)) {
        showErrorMessage("signupPasswordError", "Password must contain letters, numbers, and be at least 8 characters.")
        hasValidationErrors = true
      }

      if (!confirmPassword) {
        showErrorMessage("confirmPasswordError", "Please confirm your password.")
        hasValidationErrors = true
      } else if (userPassword !== confirmPassword) {
        showErrorMessage("confirmPasswordError", "Passwords do not match.")
        hasValidationErrors = true
      }

      if (!yearOfStudy) {
        showErrorMessage("yearOfStudyError", "Please select your year of study.")
        hasValidationErrors = true
      }

      
      if (!hasAgreedToTerms) {
        showErrorMessage("agreeTermsError", "Please agree to the terms and conditions.")
        hasValidationErrors = true
      }

      
      if (!hasValidationErrors) {
        alert("Account created successfully! Welcome to SEWA.")
      
        window.location.href = "login.html"
      }
    })
  }

  
  function showErrorMessage(errorElementId, message) {
    const errorElement = document.getElementById(errorElementId)
    if (errorElement) {
      errorElement.textContent = message
      errorElement.style.display = "block"
    }
  }


  function clearAllErrorMessages() {
    const allErrorMessages = document.querySelectorAll(".error-message")
    allErrorMessages.forEach((errorElement) => {
      errorElement.textContent = ""
      errorElement.style.display = "none"
    })
  }

 
  function isValidEmailFormat(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailPattern.test(email)
  }


  function isStrongPassword(password) {
   
    const hasMinLength = password.length >= 8
    const hasLetters = /[a-zA-Z]/.test(password)
    const hasNumbers = /\d/.test(password)

    return hasMinLength && hasLetters && hasNumbers
  }
})
