var form         = document.getElementById("assignment-form");
var inputTitle   = document.getElementById("input-title");
var inputSubject = document.getElementById("input-subject");
var inputDue     = document.getElementById("input-due");
var inputDetails = document.getElementById("input-details");

var successMsg   = document.getElementById("success-msg");

// Error elements
var errorTitle   = document.getElementById("error-title");
var errorSubject = document.getElementById("error-subject");
var errorDue     = document.getElementById("error-due");


function validateForm() {

  var isValid = true;

  // Title
  if (inputTitle.value.trim() === "") {
    showElement(errorTitle);
    highlightField(inputTitle);
    isValid = false;
  } else {
    hideElement(errorTitle);
    clearHighlight(inputTitle);
  }

  // Subject
  if (inputSubject.value === "") {
    showElement(errorSubject);
    highlightField(inputSubject);
    isValid = false;
  } else {
    hideElement(errorSubject);
    clearHighlight(inputSubject);
  }

  // Due date
  if (inputDue.value === "") {
    showElement(errorDue);
    highlightField(inputDue);
    isValid = false;
  } else {
    hideElement(errorDue);
    clearHighlight(inputDue);
  }

  return isValid;
}


// Handle form submit
form.addEventListener("submit", function(event){

  var isValid = validateForm();

  if(!isValid){
    event.preventDefault(); // stop form only if invalid
    console.log("Fix the highlighted fields.");
    return;
  }

  console.log("Form is valid. Sending to server...");

  // show success message
  showSuccessMessage();

});


// Helpers
function showElement(element) {
  element.classList.remove("hidden");
}

function hideElement(element) {
  element.classList.add("hidden");
}

function highlightField(inputElement) {
  inputElement.style.borderColor = "#e53935";
}

function clearHighlight(inputElement) {
  inputElement.style.borderColor = "";
}

function showSuccessMessage() {
  showElement(successMsg);

  setTimeout(function () {
    hideElement(successMsg);
  }, 3000);
}


// Live validation
inputTitle.addEventListener("input", function () {
  if (inputTitle.value.trim() !== "") {
    hideElement(errorTitle);
    clearHighlight(inputTitle);
  }
});

inputSubject.addEventListener("change", function () {
  if (inputSubject.value !== "") {
    hideElement(errorSubject);
    clearHighlight(inputSubject);
  }
});

inputDue.addEventListener("change", function () {
  if (inputDue.value !== "") {
    hideElement(errorDue);
    clearHighlight(inputDue);
  }
});

console.log("Add Assignment panel ready.");