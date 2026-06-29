 // auto adjust the text box height javascript file
 
 const textarea = document.getElementById("input");

  textarea.addEventListener("input", function () {
    this.style.height = "auto";
    this.style.height = this.scrollHeight + "px";
  });


