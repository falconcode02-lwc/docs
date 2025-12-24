---
sidebar_position: 1
---

# Condition

## Overview

This document describes the usage and behavior of the `SampleConditon` class, including its annotations and lifecycle.

 

```js title="SampleConditon.cond"
@FCondition
public class SampleCondition implements ICondition {
  
  @usedb;
  
  @onload
  void init() {
    @println("inititated");
  }
  
  
@run public ConditionResponse invoke(FRequest req) {


    @new ConditionResponse c;
    c.setStatus(ConditionStatus.TRUE);
    c.setMessage("Successfully complete");
    return c;
  }
}
```
 
**[Annotations](#)**
  
| Annotation / Keyword | Description |
| --- | ----------- |
| @FCondition | Registers the class as a condition. |
| ConditionStatus | TRUE or FALSE  e.g. ConditionStatus.TRUE |
| @onload | Executes the method only once when the condition is first time loaded. |
| implements ICondition |   Required to implement the invoke method.|
| @run |    Marks the method to be executed when the function is invoked.|
| @new |    Used to initialize a new object instance.|
  