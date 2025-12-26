fanStatus = JSON.parse(localStorage.getItem("fanStatus")) || false;
fanSpeed = JSON.parse(localStorage.getItem("fanSpeed")) || 0;

State = document.querySelector("#State");
Speed = document.querySelector("#Speed");

function showFan() {
  if (fanStatus) {
    State.innerHTML = "Open";
    Speed.innerHTML = fanSpeed;
  } else {
    State.innerHTML = "Closed";
    Speed.innerHTML = 0;
  }
}

showFan();

let toggleFan = () => {
  if (!fanStatus) {
    fanStatus = true;
    fanSpeed = 1;
    showFan();
    updateLocalStorage(fanStatus, fanSpeed);
  } else {
    fanStatus = false;
    fanSpeed = 0;
    showFan();
    updateLocalStorage(fanStatus, fanSpeed);
  }
};

let increaseSpeed = () => {
  if (fanStatus == true && fanSpeed < 5) {
    fanSpeed += 1;
    showFan();
    updateLocalStorage(fanStatus, fanSpeed);
  }
};

let decreaseSpeed = () => {
  if (fanStatus == true && fanSpeed > 1) {
    fanSpeed -= 1;
    showFan();
    updateLocalStorage(fanStatus, fanSpeed);
  }
};

function updateLocalStorage(fanStatus, fanSpeed) {
  localStorage.setItem("fanStatus", JSON.stringify(fanStatus));
  localStorage.setItem("fanSpeed", JSON.stringify(fanSpeed));
}
