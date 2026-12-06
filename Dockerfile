FROM node:23-alpine

WORKDIR /generator

COPY dist dist
RUN npm install --global serve

EXPOSE 20012
CMD ["serve", "-l", "20012", "-s", "/generator/dist"]

# sudo docker build -t web-sales .
