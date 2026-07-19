<div align="center">
  <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop" alt="NxtStays Banner" width="100%" height="250" style="object-fit: cover; border-radius: 12px; margin-bottom: 20px;" />

  # 🏡 NxtStays
  
  **The AI-Powered Accommodation Discovery Platform for the Modern Generation**
  
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
</div>

---

## 🚨 The Problem

Finding a good home in a new city is a highly fragmented, stressful, and time-consuming process. Today's youth (students and young professionals) face several critical pain points when relocating:
1. **Information Overload**: Scrolling through endless listings on generic platforms with inaccurate or outdated information.
2. **The "Roommate Roulette"**: Finding a flat is only half the battle; finding a compatible flatmate who shares your vibe, diet, and lifestyle is equally challenging.
3. **Lack of Neighborhood Context**: Knowing the rent isn't enough. Is the area safe at night? How's the commute to major tech parks? What's the local vibe? 
4. **Brokerage & Hidden Fees**: High brokerage fees for subpar services make moving incredibly expensive.

---

## 💡 The Solution: NxtStays

**NxtStays** is a next-generation real estate platform designed entirely around the needs of modern renters. We replace the traditional "search and scroll" experience with an intelligent, conversational, and community-driven ecosystem. 

By leveraging AI and community data, NxtStays doesn't just help you find a house—it helps you find your *home*, your *neighborhood*, and your *people*.

---

## ✨ Key Features

### 🤖 Smart Match AI
Don't want to use complex filters? Just chat with our AI! Tell NxtStays exactly what you want (e.g., *"I need a pet-friendly 1BHK in Gachibowli under 20k near the Metro"*), and our AI will instantly understand your context and return the perfect matching property cards right in the chat window.

### 👥 Roommate Finder
A built-in social discovery tool to find compatible flatmates. Browse profiles of people looking in your preferred areas. View their occupation, budget, and lifestyle "Vibe Check" tags (e.g., *Early Bird, Non-Smoker, Techie*) to ensure a perfect match before you sign a lease.

### 🗺️ Local Area Guides
AI-curated neighborhood insights that tell you the real story of a locality. View detailed "Safety Scores", "Commute Indexes", and curated lists of nearby essentials (cafes, transit, hospitals) to make an informed decision about where you want to live.

### 🎥 Virtual Tours
Save time on physical visits. Our premium listings feature immersive 3D/Video virtual tours, allowing you to walk through the property from your laptop.

### 📋 Application Dashboard
A seamless, transparent dashboard to track the status of your rental applications (Pending, Approved, Rejected) and pay token advances instantly without dealing with middlemen.

---

## 🛠️ Tech Stack

**Frontend:**
- React.js (Vite)
- Tailwind CSS
- Shadcn UI (for beautiful, accessible component design)
- Lucide React (Icons)
- React Router DOM

**Backend:**
- Node.js
- Express.js
- TypeScript
- MongoDB & Mongoose (Database)
- JWT (Authentication)

---

## 🚀 Getting Started

Follow these steps to run NxtStays locally on your machine.

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (Local instance or MongoDB Atlas cluster)

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/NxtStays.git
cd NxtStays
```

### 2. Setup the Backend
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory and add the following variables:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
```
Start the backend server:
```bash
npm run dev
```

### 3. Setup the Frontend
Open a new terminal window:
```bash
cd client
npm install
```
Create a `.env` file in the `client` directory:
```env
VITE_API_URL=http://localhost:5000/api
```
Start the frontend development server:
```bash
npm run dev
```

Your application should now be running! The frontend will be available at `http://localhost:5173`.

---

## 🏆 Hackathon Submission

This project was built during a hackathon to revolutionize the PropTech space. 

**Design Philosophy**:
- **Aesthetics First**: Utilizing a modern indigo/slate color palette, glassmorphism, and smooth animations to provide a premium user experience.
- **Context-Aware**: Anticipating user needs (like roommates and area safety) rather than just providing a raw database of houses.

---

<div align="center">
  <i>Built with ❤️ for the future of living.</i>
</div>