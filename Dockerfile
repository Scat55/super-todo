# Используем Debian-based Node
FROM node:20-slim

# Рабочая директория
WORKDIR /app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем весь проект
COPY . .

# Строим Nuxt
RUN npm run build

# Экспонируем порт
EXPOSE 3000

# Запуск Nuxt
CMD ["node", ".output/server/index.mjs"]
