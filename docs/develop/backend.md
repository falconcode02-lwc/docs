---
sidebar_position: 4
---

# Backend

## Java 17+

Follow Java SDK documentation https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html

 
```bash title="Clone repository & install dependency"

git clone https://signage-admin@bitbucket.org/pfapp/falconflowworker.git


```


```java title="src/main/resources/application.properties"

spring.profiles.active=dev <- set to dev

```


```java title="src/main/resources/application-dev.properties"

open 

app.cors.allowed-origins=http://localhost:4200 <-- allow origin of you angular application

spring.workflowTaskQueue=MICROSERVICE_TASK_QUEUE_V2 <-- Temporal queue name keep this same

spring.temporal.connection.target=127.0.0.1:7233 <-- Change this as per Temporal server  / Default is 7233

```

```java title="src/main/resources/application-dev.properties"

spring.datasource.url= jdbc:mysql://localhost:3306/falconflow?allowPublicKeyRetrieval=true&useSSL=false <-- Mysql data source url

spring.datasource.username=  <- Mysql User Name

spring.datasource.password=. <- Mysql Password

```

#### Once configuration done Run worker application
