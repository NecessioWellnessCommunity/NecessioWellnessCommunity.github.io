FROM ruby:4.0.10

RUN apt-get update && \
    apt-get install -y build-essential libpq-dev nodejs

WORKDIR /usr/src/app

COPY Gemfile* ./

RUN bundle install

COPY . .

EXPOSE 4000

CMD ["bundle", "exec", "jekyll", "serve", "--host", "0.0.0.0"]
