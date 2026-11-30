FROM nginx:alpine

# Copy static app
COPY public/ /usr/share/nginx/html/
COPY data/   /usr/share/nginx/html/data/
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 8080
