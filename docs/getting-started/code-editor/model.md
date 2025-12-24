---
sidebar_position: 2
---

# Model 

## Overview

This document describes the usage and behavior of the `SampleModel` class.

```js title="SampleModel.mod"
public class SampleModel {
    private Integer id;
    private String name; 
}
```


```js title="Uasge in function/controller/condition"
@FFunction
public class SampleFunction implements IFunction {

    @onload 
    void init() {
        // Initialization logic here
    }

    @run 
    public FunctionResponse invoke(FRequest req) {

        @new SampleModel sm;
        sm.setId(1);
        sm.setName("John");

        @new FunctionResponse fr;
        fr.setStatus(FunctionStatus.SUCCESS);
        fr.setMessage("Success");
        return fr;
    }
}
```


**[Annotations](#)**
  
| Annotation / Keyword | Description |
| --- | ----------- |
| @FFunction | Registers the class as a function. |
| @onload | Executes the method only once when the function is first time loaded. |
| implements IFuntion | Required to implement the invoke method.|
| @run |    Marks the method to be executed when the function is invoked.|
| @new |    Used to initialize a new object instance.|


