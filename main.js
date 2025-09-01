const submit = document.querySelector("button");

let height = document.querySelector("#height");
let weight = document.querySelector("#weight");

submit.addEventListener("click", (e) => {
  e.preventDefault();

  if (height.value == "" || weight.value == "") {
    alert("Debes llenar los campos");
    return;
  }

  const result = weight.value/(height.value * height.value);

  let message;

  if (result < 18.5) {
    message = 'Bajo peso';
  }else if (result < 24.9){
    message = 'Peso normal';
  }else if (result < 29.9){
    message = 'Sobrepeso';
  }else{
    message = 'Obesidad';
  }

  document.querySelector('p').style.margin = '50px 0';
  document.querySelector('p').textContent = message;
});
