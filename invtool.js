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
    alert(text);
};

scanner.render(qr_callback_success);
scanner.applyVideoConstraints({focusMode: "continuous"});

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
