// === FUNCTIONS ===

// buzzer function
function buzzer(colour, size) {
  noStroke();
  fill(colour);
  circle(cx, cy, houseDiam * size);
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
function createRocks(num) {
  let list = [];

  for (let i = 0; i < num; i++) {
    let angle = random(TWO_PI);
    let distance = sqrt(random()) * (houseDiam / 2 + 20 - rockD / 2) * spread;

    list.push({
      x: cx + cos(angle) * distance,
      y: cy + sin(angle) * distance,
      clr: i % 2 === 0 ? oppositionRockClr : homeTeamRock,
      shape: "c",
    });
  }
  return list;
}

// drawRocks
function drawRocks(list, size) {
  noStroke();

  for (let r of list) {
    fill(r.clr);

    // logic for changing shapes
    if (r.shape === "c") {
      circle(r.x, r.y, size);
    } else if (r.shape === "r") {
      square(r.x - size / 2, r.y - size / 2, size);
    } else if (r.shape === "l") {
      push();
      stroke(r.clr);
      strokeWeight(16);
      line(r.x, r.y, r.x * 0.5, r.y * 0.5);
      pop();
    }
  }
}
// calculates distance from segment
function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;

  if (dx === 0 && dy === 0) {
    return dist(px, py, x1, y1);
  }

  const t = constrain(
    ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy),
    0,
    1,
  );

  const closestX = x1 + t * dx;
  const closestY = y1 + t * dy;

  return dist(px, py, closestX, closestY);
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
    const filePrompt = prompt(
      "What should we call your sketch, eh?",
      "curl_art",
    );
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
// ui Config
function uiSetup() {
  // point/line/plane
  document.getElementById("point").addEventListener("click", () => {
    setRockShape("c")
  })

  document.getElementById("line").addEventListener("click", () => {
    setRockShape("l")
  })

  document.getElementById("plane").addEventListener("click", () => {
    setRockShape("r")
  })

  // proportions 
  document.getElementById("full").addEventListener("click", () =>{
    selectedProps = "full";
  })
  document.getElementById("half").addEventListener("click", () =>{
    selectedProps = "half";
  })

  // export + together mode
  document.getElementById("together").addEventListener("click", () => {
    togetherLogic();
  })

  document.getElementById("export").addEventListener("click", () => {
    saveSketch();

  })
} 
