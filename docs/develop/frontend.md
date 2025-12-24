---
sidebar_position: 5
---

# Frontend

## Angular 19+


#### Install nodejs

Follow Nodejs documentation https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html



```bash title="Install Angular CLI"

npm install -g @angular/cli@19

```

```bash title="Clone repository & install dependency"

git clone https://signage-admin@bitbucket.org/pfapp/falconfrontend.git

cd falconfrontend

npm install

```


```bash title="Configure backend server url"

open src/app/environments/environment.ts

export const environment = { 
    apiUrl: 'http://localhost:4040', <- Change url as per backend falconflow server
};

```

```bash title="Start application"

npm start

```








