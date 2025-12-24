---
sidebar_position: 3
---

# UPDATE 

## Overview

This document describes the usage and behavior of the `UPDATE` statement, including its annotations.


```sql title="Update"

Employee emp = [SELECT id from Employee where id = 1];

emp.setName("John Cena");
emp.setActive(false);

update emp;
```

```sql title="Update with return object"
Employee emp = [SELECT id from Employee where id = 1];

emp.setName("John Cena");
emp.setActive(false);
 
Employee empr = update emp;
@println(empr.getId());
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
        
        @new Employee emp;
        emp.setName("John");
        emp.setActive(true);
        Employee empr = insert emp;
        @println(empr.getId());

        @new FunctionResponse fr;
        fr.setStatus(FunctionStatus.SUCCESS);
        fr.setMessage("Success");
        return fr;
    }
}
```