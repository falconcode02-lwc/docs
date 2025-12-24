---
sidebar_position: 1
---

# Introduction

## 🦅 FalconFlow

**Falcon Flow** is an intelligent **DSL-driven low-code workflow platform** designed for developers and architects who want both **control and simplicity**.  
It combines **drag-and-drop workflow design**, **Java DSL scripting**, and **Temporal-based orchestration**, all running within a **powerful, modular architecture**.

---

## 🚀 Key Highlights

- **🧩 DSL-Powered Execution**
  - Define workflow logic using a simple **Domain Specific Language (DSL)**.
  - Compile and run Java-equivalent code dynamically — no redeployment required.
  - Reuse services, database models, and logic directly in DSL.

- **🎨 Drag-and-Drop Workflow Builder**
  - Intuitive **Angular + Ant Design** UI for building process flows visually.
  - Create, connect, and configure workflow nodes with real-time validation.
  - Supports nested, conditional, and parallel execution blocks.

- **⚙️ Temporal Integration**
  - Backed by **Temporal.io** for resilient, distributed orchestration.
  - Ensures **fault tolerance**, **retries**, and **state persistence** automatically.
  - Integrates seamlessly with microservice architectures.

- **🧠 Smart DSL Engine**
  - Dynamically compiles DSL scripts using Java’s `javax.tools` compiler.
  - Supports **runtime bean registration**, **dependency injection**, and **hot reloads**.
  - Enables developers to write logic with annotations like `@run`, `@onload`, and `@usedb`.

- **💾 Persistence Layer**
  - Manage workflows, APIs, and domain objects directly through the UI.
  - Store and version workflow definitions using MySQL or Postgres.
  - Export and import flows for migration and reuse.

- **🌐 API-First Design**
  - Define APIs visually and bind them to DSL code blocks.
  - Auto-generate API documentation from metadata.
  - Supports synchronous and asynchronous execution models.

---

## 🧰 Developer Features

- **Runtime Compilation:** In-memory Java compiler for hot class loading.
- **Dynamic Beans:** Register or unregister beans without restarting the app.
- **Integrated Logging:** Centralized event, workflow, and function logging.
- **Extensible Plugins:** Add connectors for REST, database, Kafka, or email.
- **Profile Support:** Configure environment-specific settings via Spring profiles.

---

## 💡 Example

A simple DSL-based controller:

```javascript
@FController
public class Controller1 implements IController {

  @usedb;

  @onload
  void init() {
    @println("Controller initialized");
  }

  @run
  public CreateResponse invokeCreate(FCreateRequest req) {
    @new CreateResponse res;
    res.setMessage("Workflow executed successfully");
    res.setStatus(ControllerStatus.SUCCESS);
    return res;
  }
}
