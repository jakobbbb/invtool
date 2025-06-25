.PHONY: serve-dev
serve-dev: dev-server/server.crt
	live-server --https=dev-server/https-conf.js

dev-server/server.crt:
	cd dev-server && ./init_self_signed_cert.sh
