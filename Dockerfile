# kai-labs — focus.beer 官网/导航页（Vite 静态站，nginx 托管）
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm config set registry https://registry.npmmirror.com \
  && npm install --legacy-peer-deps --no-audit --no-fund
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY deploy/default.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
