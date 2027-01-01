
"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";


function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );
}
export default function Home() {
  const [language, setLanguage] = useState("Hindi");
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const hindi = language === "Hindi";

  async function handleEmailAuth(e) {
    e.preventDefault();
    setMessage("Please wait...");

    if (isSignup) {
      const { error } = await .signUp({
        email,getSupabase().auth
        password,
        options: {
          emailRedirectTo: window.location.origin
        }
      });

      setMessage(error ? error.message :
        "Account created! Please check your email.");
    } else {
      const { error } = await .signInWithPassword({
        email,getSupabase().auth
        password
      });

      setMessage(error ? error.message : "Login successful!");
    }
  }

  async function handleGoogleLogin() {
    const { error } = await .signInWithOAuth({
      provider: "google",getSupabase().auth
      options: {
        redirectTo: window.location.origin
      }
    });

    if (error) setMessage(error.message);
  }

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
        <h1 style={{ color: "#00e5ff" }}>AK GAMING</h1>
        <button
          onClick={() => setLanguage(hindi ? "English" : "Hindi")}
          style={{ padding: "10px 15px", borderRadius: "8px" }}
        >
          {hindi ? "English" : "हिंदी"}
        </button>
      </header>

      <section style={{ textAlign: "center", padding: "35px 10px" }}>
        <h2 style={{ fontSize: "30px", marginBottom: "12px" }}>
          {hindi ? "गेमिंग की दुनिया में आपका स्वागत है!" :
            "Welcome to the World of Gaming!"}
        </h2>
        <p style={{ color: "#b8c5dc" }}>
          {hindi ? "खेलो, जीतो और मज़े करो!" : "Play, Win and Have Fun!"}
        </p>
      </section>

      <section style={{
        maxWidth: "420px",
        margin: "0 auto 45px",
        padding: "25px",
        background: "#20294a",
        border: "1px solid #00c8ff",
        borderRadius: "15px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          {isSignup
            ? (hindi ? "नया अकाउंट बनाएँ" : "Create Account")
            : (hindi ? "लॉगिन करें" : "Login")}
        </h2>

        <form onSubmit={handleEmailAuth}>
          <input
            type="email"
            placeholder={hindi ? "ईमेल डालें" : "Enter Email"}
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{
              width: "100%", padding: "13px", marginBottom: "12px",
              borderRadius: "8px", border: "none"
            }}
          />

          <input
            type="password"
            placeholder={hindi ? "पासवर्ड डालें" : "Enter Password"}
            value={password}
            onChange={e => setPassword(e.target.value)}
            minLength={8}
            required
            style={{
              width: "100%", padding: "13px", marginBottom: "15px",
              borderRadius: "8px", border: "none"
            }}
          />

          <button type="submit" style={{
            width: "100%", padding: "13px", borderRadius: "8px",
            border: "none", background: "#00c8ff", color: "#081020",
            fontWeight: "bold"
          }}>
            {isSignup
              ? (hindi ? "अकाउंट बनाएँ" : "Sign Up")
              : (hindi ? "लॉगिन करें" : "Login")}
          </button>
        </form>

        <p style={{ textAlign: "center", margin: "15px 0" }}>
          {hindi ? "या" : "OR"}
        </p>

        <button onClick={handleGoogleLogin} style={{
          width: "100%", padding: "13px", borderRadius: "8px",
          border: "none", background: "white", color: "#222",
          fontWeight: "bold"
        }}>
          {hindi ? "Google से लॉगिन करें" : "Continue with Google"}
        </button>

        <p style={{ textAlign: "center", marginTop: "18px" }}>
          {isSignup
            ? (hindi ? "पहले से अकाउंट है? " : "Already have an account? ")
            : (hindi ? "नया अकाउंट चाहिए? " : "Need an account? ")}
          <button
            onClick={() => {
              setIsSignup(!isSignup);
              setMessage("");
            }}
            style={{
              color: "#00e5ff", background: "none",
              border: "none", fontWeight: "bold"
            }}
          >
            {isSignup
              ? (hindi ? "लॉगिन" : "Login")
              : (hindi ? "Signup" : "Sign Up")}
          </button>
        </p>

        {message && (
          <p style={{
            textAlign: "center", marginTop: "15px",
            color: "#00e5ff", overflowWrap: "anywhere"
          }}>
            {message}
          </p>
        )}
      </section>

      <h2 style={{ marginBottom: "20px" }}>
        {hindi ? "हमारे गेम्स" : "Our Games"}
      </h2>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
        gap: "15px"
      }}>
        {["Puzzle Game", "Action Game", "Racing Game", "Arcade Game"].map(game => (
          <div key={game} style={{
            padding: "30px 12px",
            textAlign: "center",
            background: "#20294a",
            border: "1px solid #00c8ff",
            borderRadius: "14px"
          }}>
            <h3>{game}</h3>
            <p style={{ marginTop: "12px", color: "#9db5d5" }}>
              {hindi ? "जल्द आ रहा है" : "Coming Soon"}
            </p>
          </div>
        ))}
      </section>

      <footer style={{
        textAlign: "center", marginTop: "60px", color: "#8c9ab5"
      }}>
        © 2027 AK GAMING
      </footer>
    </main>
  );
}
