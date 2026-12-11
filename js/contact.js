const form = document.querySelector(".contact-form");
const nameInput = form.querySelector("input[type='text']");
const emailInput = form.querySelector("input[type='email']");
const subjectSelect = form.querySelector("select");
const messageInput = form.querySelector("textarea");
const successBox = form.querySelector(".form-success");
const submitButton = form.querySelector(".btn");

function showError(input, message) {
  const group = input.parentElement;
  group.classList.remove("valid");
  group.classList.add("invalid");
  group.querySelector(".error").textContent = message;
}

function showValid(input) {
  const group = input.parentElement;
  group.classList.remove("invalid");
  group.classList.add("valid");
  group.querySelector(".error").textContent = "";
}

function validateName() {
  const value = nameInput.value.trim();

  if (value === "") {
    showError(nameInput, "من فضلك اكتب اسمك بالكامل");
    return false;
  }
  if (value.length < 3) {
    showError(nameInput, "الاسم يجب ألا يقل عن 3 أحرف");
    return false;
  }
  if (!/^[\u0600-\u06FFa-zA-Z\s]+$/.test(value)) {
    showError(nameInput, "الاسم يجب أن يحتوي على حروف فقط");
    return false;
  }

  showValid(nameInput);
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();

  if (value === "") {
    showError(emailInput, "من فضلك اكتب بريدك الإلكتروني");
    return false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    showError(emailInput, "صيغة البريد الإلكتروني غير صحيحة");
    return false;
  }

  showValid(emailInput);
  return true;
}

function validateSubject() {
  if (subjectSelect.value === "") {
    showError(subjectSelect, "من فضلك اختر موضوع الرسالة");
    return false;
  }

  showValid(subjectSelect);
  return true;
}

function validateMessage() {
  const value = messageInput.value.trim();

  if (value === "") {
    showError(messageInput, "من فضلك اكتب رسالتك");
    return false;
  }
  if (value.length < 10) {
    showError(messageInput, "الرسالة قصيرة جدًا (10 أحرف على الأقل)");
    return false;
  }
  if (value.length > 1000) {
    showError(messageInput, "الرسالة طويلة جدًا (الحد الأقصى 1000 حرف)");
    return false;
  }

  showValid(messageInput);
  return true;
}

function checkField(input, validate) {
  input.addEventListener("blur", validate);

  input.addEventListener("input", function () {
    const group = input.parentElement;
    if (group.classList.contains("invalid") || group.classList.contains("valid")) {
      validate();
    }
  });
}

checkField(nameInput, validateName);
checkField(emailInput, validateEmail);
checkField(subjectSelect, validateSubject);
checkField(messageInput, validateMessage);

function resetForm() {
  form.reset();

  form.querySelectorAll(".form-group").forEach(function (group) {
    group.classList.remove("valid", "invalid");
    group.querySelector(".error").textContent = "";
  });
}

function sendForm() {
  submitButton.disabled = true;
  submitButton.textContent = "جاري الإرسال...";

  setTimeout(function () {
    successBox.classList.add("show");
    resetForm();
    submitButton.disabled = false;
    submitButton.textContent = "إرسال الرسالة";

    setTimeout(function () {
      successBox.classList.remove("show");
    }, 6000);
  }, 800);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameOk = validateName();
  const emailOk = validateEmail();
  const subjectOk = validateSubject();
  const messageOk = validateMessage();

  if (nameOk && emailOk && subjectOk && messageOk) {
    sendForm();
  } else {
    form.querySelector(".invalid input, .invalid select, .invalid textarea").focus();
  }
});
