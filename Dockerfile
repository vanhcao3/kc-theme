FROM harbor.vht.vn/c4i/keycloak:26.2.0
WORKDIR /opt/bitnami/keycloak
COPY --chown=1001:root /dist_keycloak/ats-theme.jar /opt/bitnami/keycloak/providers/

USER 1001
ENTRYPOINT [ "/opt/bitnami/scripts/keycloak/entrypoint.sh" ]
CMD [ "/opt/bitnami/scripts/keycloak/run.sh" ]