
"use client";

import { useState } from "react";

export default function Home() {
  const [language, setLanguage] = useState("Hindi");

  const hindi = language === "Hindi";

  return (
    <main style={{
      minHeight: "100vh",
      padding: "25px",
      background: "linear-gradient(135deg,#080b18,#171044)",
      color: "white",
      fontFamily: "Arial"
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px"
      }}>
        <h1 style={{color:"#00e5ff"}}>AK GAMING</h1>
        <button onClick={() => setLanguage(hindi ? "English" : "Hindi")}
          style={{padding:"10px 15px",borderRadius:"8px"}}>
          {hindi ? "English" : "हिंदी"}
        </button>
      </header>

      <section style={{textAlign:"center",padding:"70px 10px"}}>
        <h2 style={{fontSize:"38px",marginBottom:"18px"}}>
          {hindi ? "गेमिंग की दुनिया में आपका स्वागत है!" :
          "Welcome to the World of Gaming!"}
        </h2>
        <p style={{color:"#b8c5dc",fontSize:"17px"}}>
          {hindi ? "खेलो, जीतो और मज़े करो!" :
          "Play, Win and Have Fun!"}
        </p>
      </section>

      <h2 style={{marginBottom:"20px"}}>
        {hindi ? "हमारे गेम्स" : "Our Games"}
      </h2>

      <section style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",
        gap:"15px"
      }}>
        {["Puzzle Game","Action Game","Racing Game","Arcade Game"].map(game => (
          <div key={game} style={{
            padding:"30px 12px",
            textAlign:"center",
            background:"#20294a",
            border:"1px solid #00c8ff",
            borderRadius:"14px"
          }}>
            <h3>{game}</h3>
            <p style={{marginTop:"12px",color:"#9db5d5"}}>
              {hindi ? "जल्द आ रहा है" : "Coming Soon"}
            </p>
          </div>
        ))}
      </section>

      <footer style={{
        textAlign:"center",
        marginTop:"60px",
        color:"#8c9ab5"
      }}>
        © 2026 AK GAMING
      </footer>
    </main>
  );
}
