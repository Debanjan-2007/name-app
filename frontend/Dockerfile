FROM node:22-alpine

WORKDIR /app

COPY package.json ./
RUN npm install --omit=dev

COPY app.js ./
COPY public ./public

ENV NODE_ENV=production
ENV BACKEND_URL=http://backend:8000
EXPOSE 3000

CMD ["npm", "start"]
