# invtool

little tool for taking inventory at bauhaus uni

![](https://gist.githubusercontent.com/jakobbbb/c34eab041dffaa352166e2d7d49a4b5e/raw/0fd3d2bc1ed5d9392c32d2b68b6a2ab5477f5073/invtool.webp)

## dependencies

```
poetry install --no-root
```

Names for items that were registered the last time inventory was taken
are read from
`BUW VR Inventar 43305000 - 20-10-2023.xlsx`, which must be placed at
the project root, i.e. the same directory as this README file.

> [!NOTE]
> That is, you will likely want to supply your own pre-existing
> inventory spreadsheet here.  You will have to adapt `inventory.py`
> accordingly.

## setup

Just run `make`.  This will generate a self-signed cert and start the
server with `gunicorn`.

## inv'ing

Navigate your mobile device browser to whereever the server is hosted,
something like `https://172.22.42.69:8000/`.  It's best to host on a
device connected to eduroam, as that'll allow other devices within
eduroam to access the server.

Scan

???

Profit
