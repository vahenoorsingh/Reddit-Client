const lanes = document.getElementById("lanes");
const subredditInput = document.getElementById("subredditInput");
let lanesList = [];
function toggleAdder() {
  popupContainer.classList.toggle("isHidden");
  popupContainer.classList.toggle("popupContainer");

  console.log("Button clicked! Current classes:", popupContainer.className);
}
async function getRedditData(subredditName) {
  const response = await fetch(
    `https://www.reddit.com/r/${subredditName}.json`
  );
  const data = await response.json();
  return data;
}
async function addLane() {
  subredditName = subredditInput.value;
  const data = await getRedditData(subredditName);
  lanesList.push({ name: subredditName, data: data.data.children });
  console.log(lanesList);
  const laneHTML= `<div class="laneContainer">
        <div class="laneHeader" id="l${lanesList.length - 1}">
            <p>r/${subredditName}</p>
            <div class="menuWrapper">
                <button class="optionButton" onclick="toggleOption('o${lanesList.length - 1}')">
                    <span class="material-symbols-outlined"> menu </span>
                </button>
                <div class="menuPopup isHidden" id="o${lanesList.length - 1}">
                    <button>Delete</button>
                    <button>Refresh</button>
                </div>
            </div>
        </div>
        <div class="laneBody" id="b${lanesList.length - 1}">
        </div>
      </div>`;
    lanes.insertAdjacentHTML('beforeend', laneHTML);
  updateLane(lanesList.length - 1);
}
function updateLane(laneIndex) {
  laneBody = document.getElementById(`b${laneIndex}`);
  laneBody.innerHTML = "";
  lanesList[laneIndex].data.forEach((element) => {
    laneBody.innerHTML += `<div class="lanePost">
            <div class="postUpvotes">
              <p>${element.data.ups}</p>
            </div>
            <div class="postContent">
              <p>
                ${element.data.title}
              </p>
            </div>
          </div>`;
  });
}
function toggleOption(optionIndex){
    console.log("hello")
    document.getElementById(`o${optionIndex}`).classList.toggle("isHidden");
}
