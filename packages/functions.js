// === FUNCTIONS ===

// buzzer function
function buzzer(colour, size, shape) {
  noStroke();
  fill(colour);

  const diam = houseDiam * size;

  if (shape === "r") {
    square(cx - diam / 2, cy - diam / 2, diam);
  } else {
    circle(cx, cy, diam);
  }
}

// boards function
function boards(boardThickness, boardBg) {
  let boardW = boardThickness;
  noStroke();
  for (let i = 0; i < 2; i++) {
    let x = i * (width - boardW);
    fill(boardBg);
    rect(x, 0, boardW, height);
  }
}

// createRocks
function createRocks(num, startIndex = 0) {
  let list = [];

  for (let i = 0; i < num; i++) {
    let angle = random(TWO_PI);
    let distance = sqrt(random()) * (houseDiam / 2 + 20 - rockD / 2) * spread;

    list.push({
      x: cx + cos(angle) * distance,
      y: cy + sin(angle) * distance,
      clr: (startIndex + i) % 2 === 0 ? oppositionRockClr : homeTeamRock,
      shape: "c",
    });
  }
  return list;
}

// drawRocks
function drawRocks(list) {
  noStroke();

  for (let r of list) {
    fill(r.clr);

    const size = getElementSize(r);

    // logic for changing shapes
    if (r.shape === "c") {
      circle(r.x, r.y, size);
    } else if (r.shape === "r") {
      square(r.x - size / 2, r.y - size / 2, size);
    }
  }
}
// together
function togetherLine(list) {
  push();
  stroke(80);
  strokeWeight(2);

  // drawing the line
  for (let i = 0; i < list.length - 1; i++) {
    line(list[i].x, list[i].y, list[i + 1].x, list[i + 1].y);
  }
  pop();
}
// together mode logic
function togetherLogic() {
  togetherState = !togetherState;
  redraw();
}
// export
function saveSketch() {
  const filePrompt = prompt("What should we call your sketch, eh?", "curl_art");
  if (!filePrompt) return false;

  const formatInput = prompt(
    "What do you want to save your sketch as? Choose jpg, png,webp or pdf.",
    "jpg",
  );
  if (formatInput === null) return false;

  const formatPrompt = formatInput.toLowerCase();

  if (!["png", "jpg", "webp", "pdf"].includes(formatPrompt)) {
    alert("Please choose jpg, png, webp, or pdf.");
    return false;
  }

  if (formatPrompt === "pdf") {
    saveCanvasAsPdf(filePrompt.trim());
  } else {
    saveCanvas(filePrompt.trim(), formatPrompt);
  }
}

// getElementSize
function getElementSize(element) {
  const distance = dist(element.x, element.y, cx, cy);
  const maxDistance = Math.max(
    dist(cx, cy, 0, 0),
    dist(cx, cy, width, 0),
    dist(cx, cy, 0, height),
    dist(cx, cy, width, height),
  );
  const depth = Math.sqrt(constrain(distance / maxDistance, 0, 1));

  return rockD * map(depth, 0, 1, 0.75, 3.5);
}
// ui Config
function uiSetup() {
  // point/plane
  document.getElementById("point").addEventListener("click", () => {
    setRockShape("c");
  });

  document.getElementById("plane").addEventListener("click", () => {
    setRockShape("r");
  });

  // proportions
  document.getElementById("full").addEventListener("click", () => {
    selectedProps = "full";
  });
  document.getElementById("half").addEventListener("click", () => {
    selectedProps = "half";
  });

  // export + together mode
  document.getElementById("together").addEventListener("click", () => {
    togetherLogic();
  });

  document.getElementById("export").addEventListener("click", () => {
    saveSketch();
  });

  // Slider logic for bit manipulation
  const rockCountInput = document.getElementById("rock-count");
  const rockCountValue = document.getElementById("rock-count-value");

  rockCountInput.addEventListener("input", () => {
    const newCount = Number(rockCountInput.value);
    rockCountValue.textContent = newCount;

    if (newCount > rockList.length) {
      const amountToAdd = newCount - rockList.length;
      rockList.push(...createRocks(amountToAdd, rockList.length));
    } else if (newCount < rockList.length) {
      rockList.length = newCount;

      if (dragged && !rockList.includes(dragged)) {
        dragged = null;
      }
    }
    redraw();
  });
}
