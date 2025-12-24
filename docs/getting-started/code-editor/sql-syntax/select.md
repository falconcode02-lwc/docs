---
sidebar_position: 1
---

# SELECT 

## Overview

This document describes the usage and behavior of the `SELECT`, including its annotations.


```sql title="SELECT"
Employee emp = [SELECT id from Employee where id = 1];
```

```sql title="SELECT variable parameter"
Integer newid = 1;
Employee emp = [SELECT id from Employee where id := newid];

```


```sql title="SELECT like"
Integer newid = 1;
Employee emp = [SELECT id from Employee where id like '%sds%'];

```

```sql title="SELECT in"
String instr = "A,B";

Employee emp = [SELECT id from Employee where id in (instr)];

```


```sql title="SELECT data in like"

List<Employee> emp = [SELECT * from Employee];

```


```js title="SELECT query object"
@FFunction
public class SampleFunction implements IFunction {


    @onload 
    void init() {
        // Initialization logic here
    }

    @run 
    public FunctionResponse invoke(FRequest req) {
        Employee emp = [SELECT * from Employee where id = 1];


        @new FunctionResponse fr;
        fr.setStatus(FunctionStatus.SUCCESS);
        fr.setMessage("Success");
        return fr;
    }
}
```