let registered = [];

const already_registered = (item_id) => {
    for (const r of registered) {
        if (r.id === item_id) {
            return true;
        }
    }
    return false;
};

const register_itemdata = (item_id, name, serial) => {
    if (name == null || name == undefined || name == "") {
        return;
    }
    fetch(`/itemdata/${item_id}`, {
        method: "PUT",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({name: name, serial: serial})
    }).then((resp) => resp.json().then((r) => {
        console.log(r);
        if (already_registered(item_id)) {
            return;
        }
        alert(`Registered '${r[item_id].name}' ${item_id}`);
        registered.push({"id": item_id, "name": name});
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
        registered.push({"id": item_id, "name": r[item_id].name});
        update_stats();
    }));
};

const delete_item = (item_id) => {
    console.log("delete");
    fetch(`/item/${item_id}`, {
        method: "DELETE",
        headers: {"Content-type": "application/json"},
    }).then((resp) => resp.json().then((r) => {
        console.log(r);
        if (r["deleted"] === true) {
            alert(`Deleted ${r["id"]}`);
        } else {
            alert(`Could not delete ${r["id"]}, oops.`);
        }
        registered.pop();
        update_stats();
    }));
};

const update_stats = () => {
    fetch(`/stats`).then((resp) => resp.json().then((r) => {
        let count = r["count"];
        document.getElementById("footer").innerHTML =
            ` &mdash; <b>${count}</b> items registered!`;
    }));
    if (registered.length > 0) {
        document.getElementById("delete").innerHTML =
            "delete "
            + registered[registered.length - 1]["name"]
            + " ("
            + registered[registered.length - 1]["id"]
            + ")";
    }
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
    if (already_registered(item_id)) {
        return;
    }

    fetch(`/itemdata/${item_id}`).then((resp) => resp.json().then((r) => {
        if (r.name === null) {
            const name = prompt(`Enter a name for ${item_id}:`);
            if (name == null || name == undefined || name == "") {
                return;
            }
            const serial = prompt(`Optional serial number for ${name}:`);
            register_itemdata(item_id, name, serial);
        } else {
            register_item(item_id);
        }
    }));
};

document.getElementById("manual-entry").addEventListener("click", (_) => {
    qr_callback_success(prompt("Number"), _);
});

document.getElementById("delete").addEventListener("click", (_) => {
    delete_item(registered[registered.length - 1]["id"]);
});

update_stats();
const scanner = new Html5QrcodeScanner("reader", config, false);
scanner.render(qr_callback_success);
scanner.applyVideoConstraints({focusMode: "continuous"});
setInterval(update_stats, 2500);
