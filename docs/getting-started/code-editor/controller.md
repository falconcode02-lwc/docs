---
sidebar_position: 1
---

# Controller

## Overview

This document describes the usage and behavior of the `SampleController` class, including its annotations and lifecycle.


```js title="SampleController.contr"
 @FController
 public class SampleController implements IController{
     
    @onload 
    void init(){
        // Initialization logic here
    }

    @run public ControllerResponse invokeCreate(FCreateRequest req) {

        @new ControllerResponse cr;
        cr.setStatus(ControllerStatus.SUCCESS);
        cr.setMessage("Success");
        return fr
    }

    @run public InputResponse invokeInput(FInputRequest req) {

        @new InputResponse ir;
        ir.setStatus(ControllerStatus.SUCCESS);
        ir.setMessage("Success");
        return ir
    }
 }
```

**[Annotations](#)**
  
| Annotation / Keyword | Description |
| --- | ----------- |
| @FController | Registers the class as a controller. |
| @onload | Executes the method only once when the controller is first time loaded. |
| implements IController |  Required to implement the invoke method.|
| @run |    Marks the method to be executed when the function is invoked.|
| @new |    Used to initialize a new object instance.|
 
