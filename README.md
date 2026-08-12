# Teachable Machine Web App

A modern web application that uses Google's Teachable Machine model for real-time image classification with webcam support and image upload functionality.

## Features

✨ **Live Webcam Feed** - Real-time predictions from your webcam
📷 **Image Upload** - Upload images for classification
📊 **Visual Results** - Clear confidence bars for each prediction
🎨 **Modern UI** - Beautiful, responsive design
⚡ **Fast Inference** - Powered by TensorFlow.js

## Model

This app uses the Teachable Machine model at: `https://teachablemachine.withgoogle.com/models/GsmDKWRua/`

## Getting Started

### Option 1: Using Python's Built-in Server

```bash
cd /workspaces/test

# Python 3
python3 -m http.server 8000

# Or Python 2
python -m SimpleHTTPServer 8000
```

Then open your browser and go to: `http://localhost:8000`

### Option 2: Using Node.js

```bash
# Install a simple HTTP server
npm install -g http-server

# Run the server
cd /workspaces/test
http-server
```

### Option 3: Using Live Server

If you have Live Server installed in VS Code:
- Right-click on `index.html`
- Select "Open with Live Server"

## How to Use

1. **Start Camera**: Click "Start Camera" to enable your webcam
   - The app will begin making predictions in real-time
   - Results update continuously as you move

2. **Upload Image**: Click "Choose Image File" to test with an image
   - Select any image file from your computer
   - The model will classify the image
   - Results display as a list with confidence scores

3. **View Results**: Predictions appear below with:
   - Class name
   - Confidence bar (visual representation)
   - Confidence percentage

## Files

- `index.html` - Main HTML structure and styling
- `app.js` - Application logic and model handling
- `README.md` - This file

## Requirements

- Modern web browser with webcam support (Chrome, Firefox, Edge, Safari)
- Internet connection (to load TensorFlow.js and model)
- Webcam for live predictions (optional for image upload)

## Browser Compatibility

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Microsoft Edge
- ✅ Safari (requires HTTPS for webcam access)

## Troubleshooting

### "Webcam error" message
- Check browser permissions for camera access
- Ensure you've allowed the website to access your camera
- Try a different browser if it persists

### Slow predictions
- Check your internet connection (model files are loaded from CDN)
- Disable other tabs/applications consuming CPU
- Clear browser cache

### Model takes too long to load
- The first load downloads TensorFlow.js and the model
- Subsequent loads are faster (cached)

## API Reference

### Main Functions

- `startWebcam()` - Initialize and start webcam stream
- `stopWebcam()` - Stop webcam and predictions
- `predict()` - Run prediction on webcam frame
- `displayPredictions(prediction)` - Display results in UI
- `showStatus(message, type)` - Show status messages

## Customization

To use a different Teachable Machine model:
1. Open `app.js`
2. Replace the `MODEL_URL` with your model URL:
   ```javascript
   const MODEL_URL = 'YOUR_MODEL_URL_HERE/';
   ```

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **ML Framework**: TensorFlow.js
- **Model**: Google Teachable Machine
- **Server**: Python HTTP Server / Node.js HTTP Server

## License

This project uses Google's Teachable Machine and TensorFlow.js.

## Resources

- [Teachable Machine](https://teachablemachine.withgoogle.com/)
- [TensorFlow.js](https://www.tensorflow.org/js)
- [Teachable Machine Documentation](https://github.com/googlecreativelab/teachable-machine-community)

---

Made with ❤️ using Teachable Machine