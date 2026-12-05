# Stage 1: build the production version of the React app
FROM node:22-alpine AS build
WORKDIR /mera_micaela_final_site
ENV HUSKY=0
COPY package.json package-lock.json .npmrc ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: serve only the build folder
FROM node:22-alpine
WORKDIR /mera_micaela_final_site
RUN npm install -g serve
COPY --from=build /mera_micaela_final_site/build ./build
EXPOSE 5575
CMD ["serve", "-s", "build", "-l", "5575"]