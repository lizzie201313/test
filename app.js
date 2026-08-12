const MODEL_URL = "https://teachablemachine.withgoogle.com/models/GsmDKWRua/";

let model;
let webcam;
let running = false;

async function startWebcam() {
    const status = document.getElementById("status");
    const container = document.getElementById("webcam-container");

    try {
        status.className = "status loading";
        status.textContent = "Loading AI model...";

        // Load your Teachable Machine model
        model = await tmImage.load(
            MODEL_URL + "model.json",
            MODEL_URL + "metadata.json"
        );

        status.textContent = "Starting camera...";

        // Create webcam
        webcam = new tmImage.Webcam(400, 400, true);

        await webcam.setup();
        await webcam.play();

        container.innerHTML = "";
        container.appendChild(webcam.canvas);

        running = true;

        document.getElementById("startButton").disabled = true;
        document.getElementById("stopButton").disabled = false;

        document.getElementById("predictions").classList.remove("hidden");

        status.className = "status success";
        status.textContent = "Camera started!";

        window.requestAnimationFrame(loop);

    } catch (error) {
        console.error(error);

        status.className = "status error";
        status.textContent =
            "Camera could not start. Please allow camera access and try again.";

        console.error("Camera error:", error);
    }
}


async function loop() {
    if (!running) return;

    webcam.update();

    await predict();

    window.requestAnimationFrame(loop);
}


async function predict() {
    if (!model || !webcam) return;

    const predictions = await model.predict(webcam.canvas);

    const results = document.getElementById("prediction-results");
    results.innerHTML = "";

    predictions.forEach(prediction => {

        const percentage =
            (prediction.probability * 100).toFixed(1);

        const item = document.createElement("div");
        item.className = "prediction-item";

        item.innerHTML = `
            <div class="prediction-label">
                ${prediction.className}
            </div>

            <div class="prediction-bar-container">
                <div
                    class="prediction-bar"
                    style="width: ${percentage}%">
                </div>
            </div>

            <div class="prediction-value">
                ${percentage}%
            </div>
        `;

        results.appendChild(item);
    });
}


function stopWebcam() {

    running = false;

    if (webcam) {
        webcam.stop();
        webcam = null;
    }

    const container = document.getElementById("webcam-container");

    container.innerHTML = `
        <div style="color:#999;">
            Click "Start Camera" to begin
        </div>
    `;

    document.getElementById("startButton").disabled = false;
    document.getElementById("stopButton").disabled = true;

    document.getElementById("status").className = "status";
}