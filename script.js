// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const mainNav = document.getElementById("mainNav")

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", () => {
    mainNav.classList.toggle("active")
  })
}

// Portfolio Filter
const filterBtns = document.querySelectorAll(".filter-btn")
const portfolioItems = document.querySelectorAll(".portfolio-item")

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    filterBtns.forEach((b) => b.classList.remove("active"))
    // Add active class to clicked button
    btn.classList.add("active")

    const filter = btn.dataset.filter

    portfolioItems.forEach((item) => {
      if (filter === "all" || item.dataset.category === filter) {
        item.style.display = "block"
      } else {
        item.style.display = "none"
      }
    })
  })
})

// Quote Form Handler
const quoteForm = document.getElementById("quoteForm")
const photosInput = document.getElementById("photos")
const fileList = document.getElementById("fileList")
let selectedFiles = []

if (photosInput) {
  photosInput.addEventListener("change", (e) => {
    const files = Array.from(e.target.files)

    // Limit to 3 files
    if (selectedFiles.length + files.length > 3) {
      alert("Você pode anexar no máximo 3 fotos")
      return
    }

    selectedFiles = [...selectedFiles, ...files].slice(0, 3)
    updateFileList()
  })
}

function updateFileList() {
  if (!fileList) return

  fileList.innerHTML = ""

  selectedFiles.forEach((file, index) => {
    const fileItem = document.createElement("div")
    fileItem.className = "file-item"
    fileItem.innerHTML = `
            <span>${file.name}</span>
            <button type="button" class="file-remove" onclick="removeFile(${index})">×</button>
        `
    fileList.appendChild(fileItem)
  })
}

function removeFile(index) {
  selectedFiles.splice(index, 1)
  updateFileList()
}

if (quoteForm) {
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const formData = {
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      service: document.getElementById("service").value,
      message: document.getElementById("message").value,
    }

    // Format message for WhatsApp
    let whatsappMessage = `*Orçamento Não Urgente*\n\n`
    whatsappMessage += `Nome: ${formData.name}\n`
    whatsappMessage += `Telefone: ${formData.phone}\n`
    whatsappMessage += `Email: ${formData.email}\n`
    whatsappMessage += `Serviço: ${formData.service}\n\n`
    whatsappMessage += `Mensagem:\n${formData.message}\n\n`

    if (selectedFiles.length > 0) {
      whatsappMessage += `Fotos anexadas: ${selectedFiles.length}`
    }

    const whatsappUrl = `https://wa.me/5548988702634?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappUrl, "_blank")
  })
}

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})
