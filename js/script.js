const ARI_URL = 'https://spaceweather-proxy.ssb050627.workers.dev/';

fetch(ARI_URL)
  .then((response) => response.json())
  .then((data) => {
    const kindex = data.Kindex;
    const time = kindex.Time;
    const kp = kindex.CurrentP;
    const kk = kindex.CurrentK;
    const maxP = kindex.Max24P;
    const maxK = kindex.Max24K;

    console.log(time);
    console.log(kp);
    console.log(kk);
    console.log(maxP);
    console.log(maxK);
  })

  .catch((error) => {
    console.error('데이터 요청 오류:', error);
  });

let W = 720;
let N = 30;
let noiseScale = 0.01;
let star;
let stars = [];
let starCount = 100;

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 255);
  noStroke();

  for (let i = 0; i < starCount + 1; i++) {
    let randomWidth = random(0, width);
    let randomHeight = random(0, height);
    let randomSize = random(0.1, 0.5);
    star = new Star(randomWidth, randomHeight, randomSize, 255);
    stars.push(star);
  }
}

function draw() {
  blendMode(BLEND);
  background(0);
  blendMode(ADD);

  let sec = millis() * 0.0001;
  let step = width / N;

  for (let i = 0; i < N + 1; i++) {
    for (let j = 0; j < N + 1; j++) {
      let h = noise(i * noiseScale, j * noiseScale, sec) * 255;
      fill(h, 200, 255, 10);

      let eSizeX =
        4 *
        step *
        sin(
          sec +
            i * 0.1 +
            1.5 * TAU * noise(i * noiseScale, j * noiseScale, sec),
        );
      let eSizeY =
        4 *
        step *
        sin(
          sec +
            j * 0.1 +
            1.5 * TAU * noise(i * noiseScale, j * noiseScale, sec, 123.456),
        );

      let x = step * i + eSizeX;
      let y = step * j + eSizeY;
      ellipse(x, y, eSizeX, eSizeY);
    }
  }

  for (let star of stars) {
    star.update();
    star.draw();
  }
}
