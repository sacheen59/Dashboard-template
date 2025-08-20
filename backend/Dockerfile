FROM python:3.12-slim

# set environment variables
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# set working directory
WORKDIR /app

# install system dependencies
RUN apt-get update && apt-get install -y \
    build-essential \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# install python dependencies

COPY requirements.txt .
RUN pip install --upgrade pip && pip install -r requirements.txt

# copy project files
COPY . .

# command to run python
CMD [ "python","manage.py","runserver","0.0.0.0:8000" ]