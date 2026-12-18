# Stage 1: Build the component library
FROM node:24-bookworm-slim AS library-build

WORKDIR /library

ENV HUSKY=0

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

RUN npm run build
RUN npm pack --pack-destination /tmp


# Stage 2: Build the Create React App
FROM node:24-alpine AS app-build

WORKDIR /app

COPY component-library-cra-test/ ./

COPY --from=library-build /tmp/react-component-library-*.tgz ./react-component-library-1.0.7.tgz

RUN npm install ./react-component-library-1.0.7.tgz

RUN npm run build


# Stage 3: Host the production application
FROM nginx:alpine

WORKDIR /tabios_christopher_ui_garden_build_checks

COPY --from=app-build /app/build/ ./

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8018

CMD ["nginx", "-g", "daemon off;"]