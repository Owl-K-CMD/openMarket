#FROM node:20

#WORKDIR /usr/src/app

#COPY . .

#RUN npm ci
#RUN npm run build

#RUN npm install -g serve

#CMD ["serve", "-s", "dist", "-l", "5173"]
# build stage
FROM node:20 AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build


# production stage
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]