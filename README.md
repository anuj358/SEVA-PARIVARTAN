# Seva Parivartan 2.0 (सेवा परिवर्तन)

> **Uttar Pradesh Teacher Mutual Transfer Management Platform**  
> Tailored for teachers and basic education staff across all 75 districts of Uttar Pradesh, India.

---

## 🛠️ Technology Stack

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Frontend** | **Pure React 18 + Vite** | React Router v6, TypeScript, Material UI (MUI v6), Tailwind CSS, Axios |
| **Backend** | **Java Spring Boot 3.3+** | Java 21 (LTS), Spring Security 6, JWT, Jakarta Validation, Lombok, SpringDoc OpenAPI (Swagger) |
| **Database** | **MongoDB** | Port `27017` (Database name: `sevaparivartan`) |

---

## 📂 Project Structure

```
SevaPrivartan 2.0/
├── backend/                                     # Pure Java Spring Boot 3.3.2 Application
│   ├── pom.xml                                  # Maven dependencies & build configuration
│   └── src/main/
│       ├── java/org/sevaparivartan/
│       │   ├── config/                          # DataSeeder (75 UP districts & demo teachers)
│       │   ├── controller/                      # REST Controllers (Auth, Matching, Profile, Admin)
│       │   ├── dto/                             # Request/Response DTOs
│       │   ├── model/                           # MongoDB Document models
│       │   ├── repository/                      # Spring Data MongoDB repositories
│       │   ├── security/                        # Spring Security + JWT filter chain
│       │   └── service/                         # Matching engine, OTP cache, business logic
│       └── resources/
│           ├── application.properties           # MongoDB, JWT, and Swagger configuration
│           └── data/up-districts-blocks.json    # Complete 75 UP districts and administrative blocks
│
├── frontend/                                    # Pure React (Vite) Application
│   ├── vite.config.ts                           # Vite configuration with backend proxy
│   ├── package.json                             # React 18, React Router, MUI v6, Tailwind CSS
│   ├── index.html                               # HTML5 entry point
│   ├── public/                                  # Brand logo and assets
│   └── src/
│       ├── components/                          # Header, Footer, DistrictCascader, LanguageSwitcher
│       ├── context/                             # AuthContext (JWT session management)
│       ├── data/                                # UP 75 Districts & blocks catalog
│       ├── pages/                               # Pure React Pages (Home, Register, Login, Dashboard, Matches, KYC, Admin)
│       ├── App.tsx                              # React Router DOM v6 Routes
│       └── main.tsx                             # React 18 entry point
│
└── public/                                      # Official brand assets
```

---

## 🚀 How to Run Locally

### 1. Start MongoDB
Ensure MongoDB is running locally on default port `27017`:
```bash
# macOS (Homebrew)
brew services start mongodb-community
```

### 2. Start Java Spring Boot Backend (Port 8080)
```bash
cd backend
JAVA_HOME=/Library/Java/JavaVirtualMachines/jdk-21.jdk/Contents/Home ./mvnw spring-boot:run
```
- **Backend URL**: `http://localhost:8080`
- **Interactive Swagger UI**: `http://localhost:8080/swagger-ui.html`

### 3. Start Pure React Frontend (Port 3000)
```bash
cd frontend
npm run dev
```
- **Frontend URL**: `http://localhost:3000`

---

## 🔑 Quick Demo Credentials (Seeded Automatically)

| Role / Pair | Email | Password | Details |
| :--- | :--- | :--- | :--- |
| **Teacher A** | `ramesh.sharma@sevaparivartan.org` | `Teacher@123` | Agra (Achhnera) $\rightarrow$ Desires Mathura |
| **Teacher B (100% Match)** | `pooja.gupta@sevaparivartan.org` | `Teacher@123` | Mathura (Farah) $\rightarrow$ Desires Agra |
| **State Admin** | `admin@sevaparivartan.org` | `admin123` | Oversight Dashboard & KYC Verification |

---

## 🛡️ Core Features
1. **Intra-State UP Restriction**: Locked strictly to Uttar Pradesh's 75 districts.
2. **Cascading Hierarchy**: Select District $\rightarrow$ Dynamic Blocks $\rightarrow$ School Name & Address.
3. **Dual-Channel OTP**: Choose Email (✉️) or 10-Digit Mobile SMS (📱) with built-in instant dev code support.
4. **Reciprocal Geodesic Matching**: Exact district reciprocity + Haversine block distance scoring in kilometers.
5. **Privacy & Contact Exchange**: Contact info is masked until both teachers accept mutual contact.
6. **State Admin Oversight**: Real-time metrics, teacher directory, and service book KYC approvals.
