var deleteForm = document.getElementById("delete-form");

deleteForm.addEventListener("submit", function (e) {

  var confirmDelete = confirm("Are you sure you want to delete this assignment?");

  if (!confirmDelete) {
    e.preventDefault(); // stop form submission
  }

});