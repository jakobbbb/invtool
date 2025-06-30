let registered = [];

const register_name = (item_id, name) => {
    if (name == null || name == undefined || name == "") {
        return;
    }
    fetch(`/itemname/${item_id}`, {
        method: "PUT",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({name: name})
    }).then((resp) => resp.json().then((r) => {
        console.log(r);
        alert(`Registered '${r[item_id].name}' ${item_id}`);
        registered.push(item_id);
        update_stats();
    }));
};

const register_item = (item_id) => {
    fetch(`/item/${item_id}`, {
        method: "PUT",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({item_id: item_id})
    }).then((resp) => resp.json().then((r) => {
        console.log(r);
        alert(`Registered '${r[item_id].name}' ${item_id}`);
        registered.push(item_id);
        update_stats();
    }));
};

const update_stats = () => {
    fetch(`/stats`).then((resp) => resp.json().then((r) => {
        let count = r["count"];
        document.getElementById("footer").innerHTML =
            ` &mdash; <b>${count}</b> items registered!`;
    }));
};


const config = {
    fps: 10,
    qrbox: { width: 2 * 250, height: 2 * 50 },
    useBarCodeDetectorIfSupported: true,
    verbose: true,
    focusMode: "continuous",
    showTorchButtonIfSupported: true,
    showZoomSliderIfSupported: true,
    defaultZoomValueIfSupported: 2.2,
};

const qr_callback_success = (item_id, _) => {
    if (!/^\d{7}$/.test(item_id)) {
        return;
    }
    if (registered.includes(item_id)) {
        alert("Already registered :)");
        return;
    }

    fetch(`/itemname/${item_id}`).then((resp) => resp.json().then((r) => {
        if (r.name === null) {
            const name = prompt(`Enter a name for ${item_id}:`);
            register_name(item_id, name);
        } else {
            register_item(item_id);
        }
    }));
};

document.getElementById("manual-entry").addEventListener("click", (_) => {
    qr_callback_success(prompt("Number"), _);
});

update_stats();
const scanner = new Html5QrcodeScanner("reader", config, false);
scanner.render(qr_callback_success);
scanner.applyVideoConstraints({focusMode: "continuous"});
setInterval(update_stats, 2500);
