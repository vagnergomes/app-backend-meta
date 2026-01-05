# Etapa 1: usar imagem oficial do Node
FROM node:18-alpine

# Criar diretório de trabalho
WORKDIR /app

# Copiar arquivos de dependência primeiro (cache otimizado)
COPY package*.json ./

# Instalar dependências (só prod se não precisar dev deps)
RUN npm install --production

# Copiar todo o código
COPY . .

# Definir variável de ambiente (opcional)
ENV NODE_ENV=production

# Expor a porta da API (altere se precisar)
EXPOSE 5003

# Comando para iniciar
CMD ["node", "index.js"]
