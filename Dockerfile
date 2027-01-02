# The website as a container, for a server that runs Docker (staging). The first
# stage builds the pages with Node 26.15.1 and npm 11.21.3, the versions
# package.json demands. The second is nginx with those files and nothing else.
FROM node:26.15.1-bookworm-slim@sha256:91800df00693b328158b9ed5ed77eb28d63afdba500fed37789eed57dc17e214 AS build
WORKDIR /website
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json .npmrc ./
RUN npm ci
COPY . .
# The site's address goes into the pages when they are built. The setting that
# lets search engines in (NEXT_PUBLIC_ALLOW_SEARCH) is left out on purpose: an
# image built here always tells them to stay away.
ARG NEXT_PUBLIC_SITE_URL
RUN NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL:?Set it to the address of the site}" npm run build && npm run check:links

FROM nginx:1.30.9-alpine-slim@sha256:2192246648c6f5e77d39051cc572201eca0eb006a4bad0347eeab4768415b682
COPY deploy/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /website/out /usr/share/nginx/html
USER nginx
EXPOSE 8080
