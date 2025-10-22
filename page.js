"use client";

import Link from "next/link";
import Image from "next/image";
import "./style.css";

export default function Home() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", color: "#333" }}>
      {/* شريط التنقل */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 50px",
          backgroundColor: "white",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 100,
        }}
      >
        <div style={{ fontWeight: "bold", fontSize: "28px", color: "#FF4C4C" }}>
          MyShop
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          <Link href="/products" style={navLinkStyle}>Clothes</Link>
          <Link href="/pants" style={navLinkStyle}>Pants</Link>
          <Link
            href="/card"
            style={{ ...primaryButtonStyle, padding: "10px 20px", fontSize: "16px" }}
          >
            Purchases
          </Link>
        </div>
      </nav>

      {/* بانر رئيسي */}
      <div
        style={{
          marginTop: "80px",
          backgroundImage: "url('https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "90vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: "50px",
          color: "white",
          textShadow: "1px 1px 7px rgba(0,0,0,0.7)",
        }}
      >
        <h1 style={{ fontSize: "64px", marginBottom: "20px", fontWeight: "bold" }}>
          Discover the Best Men's Sweaters
        </h1>
        <p style={{ fontSize: "24px", marginBottom: "30px" }}>
          Shop the latest designs with style and comfort
        </p>
        <Link href="/products" style={primaryButtonStyle}>
          Shop Now
        </Link>
      </div>

      {/* قسم المنتجات */}
      <section style={{ padding: "50px", backgroundColor: "#f9f9f9" }}>
        <h2 style={{ fontSize: "36px", marginBottom: "40px", textAlign: "center" }}>
          Featured Products
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "30px",
          }}
        >
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="product-card"
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
                transition: "transform 0.3s, box-shadow 0.3s",
                cursor: "pointer",
              }}
            >
              <Image
                src={`https://images.pexels.com/photos/335362${i}/pexels-photo-335362${i}.jpeg`}
                alt={`Product ${i + 1}`}
                width={300}
                height={300}
                unoptimized
                style={{ objectFit: "cover", transition: "transform 0.3s" }}
              />
              <div style={{ padding: "20px" }}>
                <h3 style={{ marginBottom: "10px", fontWeight: "bold", fontSize: "18px" }}>
                  Product {i + 1}
                </h3>
                <p style={{ marginBottom: "15px", fontSize: "18px", color: "#FF4C4C" }}>$45</p>
                <Link href="/card" style={primaryButtonStyle}>
                  Buy Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// أسلوب الأزرار الرئيسية
const primaryButtonStyle = {
  backgroundColor: "#FF4C4C",
  color: "white",
  padding: "12px 25px",
  borderRadius: "8px",
  fontWeight: "bold",
  textDecoration: "none",
  fontSize: "16px",
  display: "inline-block",
  textAlign: "center",
  transition: "background-color 0.3s, transform 0.2s",
  cursor: "pointer",
};

// أسلوب روابط التنقل
const navLinkStyle = {
  textDecoration: "none",
  color: "#333",
  fontWeight: "bold",
  fontSize: "16px",
  padding: "8px 15px",
  borderRadius: "5px",
  transition: "background-color 0.3s, color 0.3s",
};
