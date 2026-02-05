FROM php:8.4-fpm-alpine

RUN apk update
RUN apk add --no-cache \
        openssh \
        git \
        pcre-dev ${PHPIZE_DEPS} \
        libjpeg-turbo-dev \
        libpng-dev \
        libwebp-dev \
        freetype-dev \
        zip \
        libzip-dev

RUN apk add --no-cache icu-dev

RUN apk add nodejs npm
RUN npm install -g npm@latest

RUN docker-php-ext-configure intl && docker-php-ext-install intl
RUN docker-php-ext-configure zip
RUN docker-php-ext-install pdo pdo_mysql exif zip
RUN php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
RUN php composer-setup.php
RUN mv composer.phar /usr/local/bin/composer
RUN php -r "unlink('composer-setup.php');"

WORKDIR /app
COPY . .
RUN composer install --no-dev --no-scripts
RUN npm install
RUN npm run build
RUN chown -R www-data:www-data /app
CMD ["php-fpm"]
