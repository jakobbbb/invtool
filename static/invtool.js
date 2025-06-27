let socket = null;
const addr = "ws://10.8.0.10:1337";

function sendCommand(cmd) {
    if (socket && socket.readyState === WebSocket.OPEN) {
        socket.send(cmd);
        console.log(`Command sent: ${cmd}`);
        alert(`Command sent: ${cmd}`);
    } else {
        alert("WebSocket not connected.");
    }
}

const config = {
    fps: 10,
    qrbox: { width: 2 * 250, height: 2 * 100 },
    useBarCodeDetectorIfSupported: false,
    verbose: true,
    focusMode: "continuous",
    showTorchButtonIfSupported: true,
    showZoomSliderIfSupported: true,
    defaultZoomValueIfSupported: 2.2,
};

const scanner = new Html5QrcodeScanner("reader", config, false);

const qr_callback_success = (text, _) => {
    sendCommand(text);
};


// scanner.start(
//     { facingMode: "environment" },
//     {
//         fps: 10,
//         qrbox: { width: 2 * 250, height: 2 * 100 },
//         useBarCodeDetectorIfSupported: false,
//         verbose: true,
//         formatsToSupport: [ Html5QrcodeSupportedFormats.CODE_39 ],
//         focusMode: "continuous",
//     },
//     qr_callback_success,
//     undefined
// );
//
//


function setupSocket() {
    socket.onopen = () => {
        console.log("Connected to WebSocket server.");
    };

    socket.onmessage = (_) => {
    };

    socket.onclose = () => {
        console.log("WebSocket closed.");
    };

    socket.onerror = (error) => {
        console.error("WebSocket error:", error);
        socket.close(); // Ensure the socket is closed on error
    };
}

function checkHealth() {
    console.log("Health?");

    if (!socket || socket.readyState !== WebSocket.OPEN) {
        if (socket) {
            socket.close();
        }
        console.log("Creating new WebSocket connection...");
        socket = new WebSocket(addr);
        setupSocket();
    }
}

checkHealth();
setInterval(checkHealth, 1000);

scanner.render(qr_callback_success);
scanner.applyVideoConstraints({focusMode: "continuous"});
