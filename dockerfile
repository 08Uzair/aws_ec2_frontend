FROM node:20

WORKDIR /aws-ec2-frontend

COPY . .
RUN npm install

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]
