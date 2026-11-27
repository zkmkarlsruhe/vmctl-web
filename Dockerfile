# The vmctl family nginx image: hub + research + exhibition + autopsy static sites,
# all built from the one Astro workspace (sites/* + shared/theme). autopsy.vmctl.org
# folded back in 2026-08-05 with the Astro overhaul (was its own image since 2026-07-22).
# docs.vmctl.org stays its own image/stack (vmctl-docs repo, own cadence).
# Base images via the harbor pull-through cache. Built by kaniko in GitLab CI
# (.gitlab-ci.yml), pushed to harbor.zkm.de/mutech/vmctl-web with a datever tag.
FROM harbor.zkm.de/dockerhub-cache/library/node:24-slim AS build
WORKDIR /src
COPY . /src
RUN npm ci && npm run build                     # -> dist/{hub,research,exhibition,autopsy}

FROM harbor.zkm.de/dockerhub-cache/library/nginx:alpine
COPY --from=build /src/dist/hub        /srv/hub
COPY --from=build /src/dist/research   /srv/research
COPY --from=build /src/dist/exhibition /srv/exhibition
COPY --from=build /src/dist/autopsy    /srv/autopsy
COPY nginx-default.conf /etc/nginx/conf.d/default.conf
# nginx:alpine runs nginx -g 'daemon off;' by default; conf routes by server_name.
