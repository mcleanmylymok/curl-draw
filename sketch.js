function setup() {
  let cnv = createCanvas(850, 550);
  cnv.parent("sketch");
  // defining
  houseDiam = 300;
  const houseRadius = houseDiam / 2;
  const boardThickness = 40;

  // setting a boundary so that the house never torches the boards
  const houseOutlineSize = 50;
  const houseBoundry = 15;
  const houseInnerRadius = houseRadius + houseOutlineSize / 2;

  // randomzing the position on the ring on each page load
  cx = random(
    boardThickness + houseRadius + houseBoundry,
    width - boardThickness - houseRadius - houseBoundry,
  );
  cy = random(houseRadius, height - houseRadius);
  rockList = createRocks(15);
  uiSetup();
  noLoop();
}

function draw() {
  background(pageClr);

  // edges of the sheet
  boards(40, boardClr);
  // outer ring
  noFill();
  strokeWeight(40);
  stroke(boardClr);
  circle(cx, cy, houseDiam);

  // buzzer
  buzzer(buzzerClr, 0.5, buzzerShape);

  // together logic
  if (togetherState) {
    togetherLine(rockList);
  }

  // drawing rocks
  drawRocks(rockList);
}
// function that applies the rock shape
function setRockShape(shape) {
  const count =
    selectedProps === "full"
      ? rockList.length
      : Math.floor(rockList.length / 2);
  buzzerShape = shape;
  for (let i = 0; i < count; i++) {
    rockList[i].shape = shape;
  }
  redraw();
}
// interactivity
function keyPressed() {
  const currentKey = key;

  // Uppercase applies the shape to every rock.
  if (["C", "R"].includes(currentKey)) {
    const shape = currentKey.toLowerCase();
    buzzerShape = shape;

    for (const rock of rockList) {
      rock.shape = shape;
    }

    redraw();
    return false;
  }

  // Lowercase applies the shape to the first half.
  if (["c", "r"].includes(currentKey)) {
    buzzerShape = currentKey;
    const halfCount = Math.floor(rockList.length / 2);

    for (let i = 0; i < halfCount; i++) {
      rockList[i].shape = currentKey;
    }

    redraw();
    return false;
  }

  // Keep E as the export key.
  if (currentKey.toLowerCase() === "e") {
    saveSketch();
  }
  // keyboard logic for together Mode
  if (currentKey.toLowerCase() === "t") {
    togetherLogic();
    return false;
  }
}
// === USER INTERACTIVITY ===
function mousePressed() {
  // search backwards and pick the top one first
  for (let i = rockList.length - 1; i >= 0; i--) {
    let r = rockList[i];
    let hit = false;
    if (r.shape === "c") {
      hit = dist(mouseX, mouseY, r.x, r.y) < getElementSize(r) / 2;
    } else if (r.shape === "r") {
      const size = getElementSize(r);

      hit = abs(mouseX - r.x) < size / 2 && abs(mouseY - r.y) < size / 2;
    }
    //  checking hit
    if (hit) {
      dragged = r;
      grabDX = r.x - mouseX;
      grabDY = r.y - mouseY;
      return;
    }
  }
}

// mouseDragged
function mouseDragged() {
  if (dragged) {
    dragged.x = mouseX + grabDX;
    dragged.y = mouseY + grabDY;
    redraw();
  }
  return false;
}

// mouseReleased
function mouseReleased() {
  dragged = null;
}

// utility from pdfJS
function saveCanvasAsPdf(fileName) {
  const canvas = document.querySelector("#sketch canvas");

  if (!canvas) {
    alert("Could not find the sketch canvas.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const pdfWidth = 612;
  const pdfHeight = pdfWidth * (canvas.height / canvas.width);
  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "pt",
    format: [pdfWidth, pdfHeight],
  });

  const image = canvas.toDataURL("image/png");
  pdf.addImage(image, "PNG", 0, 0, pdfWidth, pdfHeight);
  pdf.save(`${fileName}.pdf`);
}
