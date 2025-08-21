release-local:
	rm -rf dist && rm -rf dist_keycloak
	npm run build-keycloak-theme
	cp dist_keycloak/ats-theme.jar /home/vht/all-in-one/themes
	cd /home/vht/all-in-one && docker-compose down && docker-compose up -d

release-dev:
	rm -rf dist && rm -rf dist_keycloak
	npm run build-keycloak-theme
	docker build -t harbor.vht.vn/c4i/keycloak:26.2.0-custom .
	docker push harbor.vht.vn/c4i/keycloak:26.2.0-custom