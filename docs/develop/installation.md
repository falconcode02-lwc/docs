---
sidebar_position: 1
---

# Installation

## 🦅 FalconFlow

This guide explains installation and setup of **FalconFlow** with the latest **Temporal** version.

--- 

### Backend
- Java **17+**
- MySQL **8+**
- Temporal Server **Latest**

### Frontend
- Angular **19+**
- Node.js **18+**
- npm **9+**

### Recommended Editors
| Category | Tool |
|---|---|
Backend | IntelliJ IDEA / Eclipse  
Frontend | VS Code  

---

## 📦 Install Dependencies by OS

| Component | Windows | macOS | Linux |
|---|---|---|---|
Java 17+ | Winget / Manual | Homebrew / Manual | apt/yum |
MySQL 8+ | Installer | Homebrew | apt/yum |
Node.js 18+ | NVM / Installer | NVM / Installer | NVM / apt |
Git | Winget | XCode / Brew | apt/yum |

---

## ☕ Install Java 17+

### Windows
```powershell
winget install EclipseAdoptium.Temurin.17
java -version
```

### macOS
```bash
brew install temurin17
java -version
```

### Linux
```bash
sudo apt install openjdk-17-jdk -y
java -version
```

