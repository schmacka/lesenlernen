# Deployment Guide 🚀

This document provides detailed deployment instructions for various environments.

## Local Development

### Quick Start
```bash
# Clone the repository
git clone https://github.com/schmacka/lesenlernen.git
cd lesenlernen

# Open in browser
open index.html  # macOS
xdg-open index.html  # Linux
start index.html  # Windows
```

### With Local Server
```bash
# Python 3
python3 -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080

# Node.js
npx http-server -p 8080

# PHP
php -S localhost:8080
```

Access at: `http://localhost:8080`

## Docker Deployment

### Build and Run
```bash
# Navigate to the add-on directory
cd lesenlernen

# Build the image
docker build -t lesenlernen:latest .

# Run the container
docker run -d \
  --name lesenlernen \
  -p 8099:80 \
  --restart unless-stopped \
  lesenlernen:latest

# Check status
docker ps | grep lesenlernen

# View logs
docker logs lesenlernen

# Stop container
docker stop lesenlernen

# Remove container
docker rm lesenlernen
```

### Docker Compose
Create a `docker-compose.yml` in the repository root:
```yaml
version: '3.8'

services:
  lesenlernen:
    build: ./lesenlernen
    container_name: lesenlernen
    ports:
      - "8099:80"
    restart: unless-stopped
```

Run with:
```bash
docker-compose up -d
```

## Home Assistant Add-on

### Installation Steps

1. **Add Repository**
   - Open Home Assistant
   - Navigate to: **Settings** → **Add-ons** → **Add-on Store** → **⋮** (three dots menu) → **Repositories**
   - Add: `https://github.com/schmacka/lesenlernen`
   - Click **"Add"**

2. **Install Add-on**
   - Refresh the Add-on Store if needed
   - Find **"Lesen Lernen - Reading Learning"** in the add-on store
   - Click on it and then click **"Install"**
   - Wait for installation to complete (Home Assistant will build the Docker image)

3. **Configure**
   - No configuration needed for basic use
   - Default port: 8099

4. **Start**
   - Click "Start"
   - Enable "Start on boot" if desired
   - Enable "Watchdog" for automatic restart

5. **Access**
   - Click "Open Web UI"
   - Or navigate to: `http://[homeassistant-ip]:8099`

### Home Assistant Configuration

Add to your `configuration.yaml` for easy access:
```yaml
panel_iframe:
  lesenlernen:
    title: Lesen Lernen
    icon: mdi:book-open-page-variant
    url: http://localhost:8099
```

## Web Server Deployment

### Nginx
```nginx
server {
    listen 80;
    server_name lesenlernen.example.com;
    
    root /var/www/lesenlernen;
    index index.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
    
    # Optional: Enable gzip compression
    gzip on;
    gzip_types text/css application/javascript text/html;
}
```

### Apache
```apache
<VirtualHost *:80>
    ServerName lesenlernen.example.com
    DocumentRoot /var/www/lesenlernen
    
    <Directory /var/www/lesenlernen>
        Options -Indexes +FollowSymLinks
        AllowOverride None
        Require all granted
    </Directory>
    
    # Optional: Enable compression
    AddOutputFilterByType DEFLATE text/html text/css application/javascript
</VirtualHost>
```

## Cloud Deployment

### GitHub Pages
1. Go to repository Settings → Pages
2. Source: Deploy from a branch
3. Branch: Select your branch (e.g., `main`)
4. Folder: `/ (root)`
5. Save
6. Access at: `https://[username].github.io/lesenlernen`

### Netlify
1. Connect your GitHub repository
2. Build settings:
   - Build command: (leave empty)
   - Publish directory: `/`
3. Deploy
4. Access at your Netlify URL

### Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### Heroku
Create a `Procfile`:
```
web: python3 -m http.server $PORT
```

Create `requirements.txt`:
```
# No requirements needed
```

Deploy:
```bash
heroku create lesenlernen
git push heroku main
```

## Kubernetes Deployment

### Deployment YAML
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: lesenlernen
spec:
  replicas: 2
  selector:
    matchLabels:
      app: lesenlernen
  template:
    metadata:
      labels:
        app: lesenlernen
    spec:
      containers:
      - name: lesenlernen
        image: lesenlernen:latest
        ports:
        - containerPort: 80
---
apiVersion: v1
kind: Service
metadata:
  name: lesenlernen-service
spec:
  type: LoadBalancer
  ports:
  - port: 80
    targetPort: 80
  selector:
    app: lesenlernen
```

Apply:
```bash
kubectl apply -f deployment.yaml
```

## Environment Variables

This app doesn't require any environment variables by default. All configuration is built into the JavaScript code.

## Port Configuration

Default ports:
- Docker: 8099 (maps to internal port 80)
- Home Assistant: 8099
- Local development: 8080 (or any available port)

To change the Docker port:
```bash
docker run -d -p [YOUR_PORT]:80 lesenlernen
```

## SSL/HTTPS Setup

For production deployments, use a reverse proxy with SSL:

### Nginx with Let's Encrypt
```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d lesenlernen.example.com

# Auto-renewal
sudo certbot renew --dry-run
```

### Traefik (Docker)
```yaml
version: '3.8'

services:
  lesenlernen:
    image: lesenlernen:latest
    labels:
      - "traefik.enable=true"
      - "traefik.http.routers.lesenlernen.rule=Host(`lesenlernen.example.com`)"
      - "traefik.http.routers.lesenlernen.entrypoints=websecure"
      - "traefik.http.routers.lesenlernen.tls.certresolver=myresolver"
```

## Performance Optimization

### Browser Caching
Add to nginx config:
```nginx
location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### Compression
All modern web servers support gzip/brotli compression. Enable for better performance.

### CDN
For public deployments, consider using a CDN like:
- Cloudflare
- AWS CloudFront
- Google Cloud CDN

## Monitoring

### Docker Health Check
Add to Dockerfile:
```dockerfile
HEALTHCHECK --interval=30s --timeout=3s \
  CMD curl -f http://localhost/ || exit 1
```

### Logging
Docker logs:
```bash
docker logs -f lesenlernen
```

Nginx access logs:
```bash
tail -f /var/log/nginx/access.log
```

## Backup

No database or user data exists. Simply backup the source files:
```bash
tar -czf lesenlernen-backup.tar.gz /path/to/lesenlernen/
```

## Updates

### Docker
```bash
# Pull new image
docker pull lesenlernen:latest

# Stop and remove old container
docker stop lesenlernen && docker rm lesenlernen

# Run new container
docker run -d --name lesenlernen -p 8099:80 lesenlernen:latest
```

### Home Assistant
Add-ons update automatically or can be updated from the UI.

## Troubleshooting

### Port Already in Use
```bash
# Find process using port
sudo lsof -i :8099
# or
sudo netstat -tulpn | grep 8099

# Kill process or use different port
```

### Container Won't Start
```bash
# Check logs
docker logs lesenlernen

# Check if image exists
docker images | grep lesenlernen

# Rebuild if needed
docker build --no-cache -t lesenlernen .
```

### Permission Issues (Linux)
```bash
# Ensure proper ownership
sudo chown -R www-data:www-data /var/www/lesenlernen
sudo chmod -R 755 /var/www/lesenlernen
```

## Support

For deployment issues:
1. Check Docker/Nginx logs
2. Verify port availability
3. Check firewall settings
4. Review web server configuration
5. Open an issue on GitHub
