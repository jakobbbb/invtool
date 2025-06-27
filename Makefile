.PHONY: serve-dev
serve-dev: cert/server.crt BUW\ VR\ Inventar\ 43305000\ -\ 20-10-2023.xlsx
	poetry run gunicorn --certfile=cert/server.crt --keyfile=cert/server.key --bind=0.0.0.0:8080 main:app

cert/server.crt:
	cd cert && ./init_self_signed_cert.sh

BUW\ VR\ Inventar\ 43305000\ -\ 20-10-2023.xlsx:
	echo "Please place the old inventory excel file in the project root :3" && exit 1
