FROM node:20.15.1

# install pnpm
RUN npm install -g pnpm

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
# clear cache pnpm
RUN pnpm store prune

## dùng pnpm install 
RUN pnpm install

COPY . ./

RUN pnpm build

CMD ["pnpm", "run", "start"]
