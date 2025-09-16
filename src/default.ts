export const editorTemplate = (`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Sample Preview</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      text-align: center;
      background: #f6f8fa;
      color: #24292f;
      padding: 2rem;
    }

    h1 {
      color: #0366d6;
    }

    button {
      margin-top: 1rem;
      padding: 0.6rem 1.2rem;
      font-size: 1rem;
      border: none;
      border-radius: 6px;
      background: #28a745;
      color: white;
      cursor: pointer;
    }

    button:hover {
      background: #218838;
    }

    .box {
      margin: 2rem auto;
      width: 100px;
      height: 100px;
      background: #ddd;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.3s ease, background 0.3s ease;
    }

    .box:hover {
      background: #ffcc00;
      transform: rotate(10deg) scale(1.1);
    }
  </style>
</head>
<body>
  <h1>Hello, Template Previewer 🎉</h1>
  <p>This is a sample template. Click the button to increase the counter:</p>

  <div class="box" id="counter-box">0</div>
  <button id="increment-btn">Increment</button>

  <script>
    let count = 0;
    const box = document.getElementById("counter-box");
    document.getElementById("increment-btn").addEventListener("click", () => {
      count++;
      box.textContent = count;
    });
  </script>
</body>
</html>
`)

export const jsonTemplate = (`
{
  "initial": 0
}
`)
