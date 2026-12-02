function validateForm() {
 event.preventDefault();
  let x = document.forms["myForm"]["message"].value;

  if (x === "") {
    alert("Message must be filled out");
    return;
  }

  console.log(x);
}