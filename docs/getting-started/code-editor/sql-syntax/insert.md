---
sidebar_position: 2
---

# INSERT


## Overview

This document describes the usage and behavior of the `INSERT` statement, including its annotations.


```sql title="Insert"
@new Employee emp;

emp.setName("John");
emp.setActive(true);

insert emp;
```

```sql title="Insert with return object"
@new Employee emp;

emp.setName("John");
emp.setActive(true);

Employee empr = insert emp;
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