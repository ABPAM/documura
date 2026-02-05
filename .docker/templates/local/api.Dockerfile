FROM node:alpine

RUN apk update
RUN apk add --no-cache npm
RUN npm install -g npm@latest

WORKDIR /api
COPY . .
RUN npm install
CMD ["npm", "run", "dev"]
