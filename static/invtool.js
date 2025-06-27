const register_name = (item_id, name) => {
    fetch(`/itemname/${item_id}`, {
        method: "PUT",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({name: name})
    }).then((resp) => resp.json().then((r) => {
        console.log(r);
        alert(`Registered '${r[item_id].name}'`);
    }));
};

const register_item = (item_id) => {
    fetch(`/item/${item_id}`, {
        method: "PUT",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({item_id: item_id})
    }).then((resp) => resp.json().then((r) => {
        console.log(r);
        alert(`Registered '${r[item_id].name}'`);
    }));
};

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

const qr_callback_success = (item_id, _) => {
    fetch(`/itemname/${item_id}`).then((resp) => resp.json().then((r) => {
        if (r.name === null) {
            const name = prompt(`Enter a name for ${item_id}:`);
            register_name(item_id, name);
        } else {
            register_item(item_id);
        }
    }));
};

// const scanner = new Html5QrcodeScanner("reader", config, false);
// scanner.render(qr_callback_success);
// scanner.applyVideoConstraints({focusMode: "continuous"});

Quagga.init({
    inputStream : {
      name : "Live",
      type : "LiveStream",
      target: document.querySelector('#yourElement')    // Or '#yourElement' (optional)
    },
    decoder : {
      readers : ["code_128_reader"]
    }
  }, function(err) {
      if (err) {
          console.log(err);
          return
      }
      console.log("Initialization finished. Ready to start");
      Quagga.start();
  });
