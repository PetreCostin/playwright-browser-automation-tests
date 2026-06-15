FROM mcr.microsoft.com/playwright:v1.52.0-noble

WORKDIR /app

# Copy dependency files first for layer caching
COPY package*.json ./
RUN npm ci

# Install all Playwright browsers
RUN npx playwright install --with-deps

# Copy the rest of the source
COPY . .

# Default: run all tests headless
CMD ["npm", "test"]
