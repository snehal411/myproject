  let mydiv = document.querySelector("mydiv");
  let newElement = document.createElement("Span");
  newElement.textContent = "Love Bubbar"
  mydiv.insertAdjacentElement("beforebegin",newElement)