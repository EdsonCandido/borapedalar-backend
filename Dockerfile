# Dockerfile
FROM node:20-alpine

WORKDIR /app

# Instala dependências do sistema necessárias para Prisma
RUN apk add --no-cache openssl libc6-compat

# Copia arquivos de dependências
COPY package*.json ./

# Instala dependências
RUN npm install

# Copia o restante do projeto
COPY . .

# Gera Prisma Client
RUN npx prisma generate

# Porta padrão do backend
EXPOSE 3000

# Start da aplicação
CMD ["npm", "run", "dev"]
