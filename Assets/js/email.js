(function () {
  emailjs.init({
    publicKey: "QXM_Obx6IOZs3ZNOF",
  });
})();

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
}

const fileInput = document.getElementById("file-input");
const fileNameSpan = document.querySelector(".file-name");

const MAX_ATTACHMENT_FILE_SIZE = 30 * 1024;
const MAX_ATTACHMENT_BASE64_LENGTH = 50000;

if (fileInput) {
  fileInput.addEventListener("change", () => {
    if (fileInput.files.length > 0) {
      fileNameSpan.textContent = fileInput.files[0].name;
    } else {
      fileNameSpan.textContent = "No file chosen";
    }
  });
}

const bookingForm = document.getElementById("booking-form");
if (bookingForm) {
  bookingForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitBtn = bookingForm.querySelector("button[type='submit']");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    const formData = new FormData(bookingForm);
    const data = {};
    formData.forEach((value, key) => {
      if (key !== "attachment") data[key] = value;
    });

    data.attachment = ""; // default: no image

    if (fileInput && fileInput.files.length > 0) {
      const file = fileInput.files[0];

      if (file.size <= MAX_ATTACHMENT_FILE_SIZE) {
        try {
          const base64 = await fileToBase64(file);

          if (base64.length <= MAX_ATTACHMENT_BASE64_LENGTH) {
            data.attachment = base64;
          }
        } catch (error) {
          console.error("Base64 conversion error:", error);
        }
      }
    }

    emailjs
      .send("service_5csbak8", "template_rjwxrus", data)
      .then(() => {
        alert("✅Inspection booking request sent successfully!");
        bookingForm.reset();
        fileNameSpan.textContent = "No file chosen";
      })
      .catch((err) => {
        console.error("booking form error:", err);
        alert(
          "❌ Failed to send inspection booking request. Please try again later."
        );
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Request";
      });
  });
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const submitBtn = contactForm.querySelector("button[type='submit']");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    emailjs
      .sendForm("service_5csbak8", "template_uaofmrs", contactForm)
      .then(() => {
        alert("✅ Message sent successfully!");
        contactForm.reset();
      })
      .catch((err) => {
        console.error("Contact form error:", err);
        alert("❌ Failed to send message. Please try again later.");
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      });
  });
}

const chatForm = document.getElementById("chatForm");
if (chatForm) {
  chatForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const submitBtn = chatForm.querySelector("button[type='submit']");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    emailjs
      .sendForm("service_5csbak8", "template_uaofmrs", chatForm)
      .then(() => {
        alert("✅ Message sent successfully!");
        chatForm.reset();
      })
      .catch((err) => {
        console.error("Chat form error:", err);
        alert("❌ Failed to send message. Please try again later.");
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Now";
      });
  });
}
