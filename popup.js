if (document.querySelector(".popup")) {
  const button = document.querySelector(".button");
  const circle = document.querySelector(".circle");

  let buttonOn = false;

  button.addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!buttonOn) {
      buttonOn = true;
      circle.style.animation = "moveCircleRight 1s forwards";
      button.style.animation = "transformToYellow 1s forwards";

      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["appOn.js"]
      });
    } else {
      buttonOn = false;
      circle.style.animation = "moveCircleLeft 1s forwards";
      button.style.animation = "transformToBlue 1s forwards";

      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["appOff.js"]
      });
    }
  });
}
