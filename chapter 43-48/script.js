function showAlert() {
    alert("Link clicked!");
  }


  function msg1() {
    alert("Cliked");
  }
 
  function deleteRow(btn) {
    btn.closest("tr").remove();
  }


  
  function changeImage() {
    document.getElementById("myImage").src = "./assits/n2.jpeg";
}

function resetImage() {
    document.getElementById("myImage").src = "./assits/n3.jpeg";
}

let count = 0;

function increase() {
    count++;
    document.getElementById("counter").innerText = count;
}

function decrease() {
    count--;
    document.getElementById("counter").innerText = count;
}