FROM node:22-alpine

WORKDIR /usr/src/app

COPY package*.json .

RUN npm install

ENV PORT=5000

EXPOSE 5000

COPY . .

CMD ["npm","start"]