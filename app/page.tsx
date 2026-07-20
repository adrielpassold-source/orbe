export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F7F8FA",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          background: "white",
          padding: 40,
          borderRadius: 24,
          boxShadow: "0 10px 30px rgba(0,0,0,.08)",
          width: 420,
        }}
      >
        <h1
          style={{
            color: "#234E70",
            marginBottom: 10,
          }}
        >
          Orbe
        </h1>

        <p
          style={{
            color: "#666",
            marginBottom: 30,
          }}
        >
          Seu controle financeiro, simples e elegante.
        </p>

        <button
          style={{
            width: "100%",
            padding: 18,
            background: "#234E70",
            color: "white",
            border: "none",
            borderRadius: 14,
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Começar
        </button>
      </div>
    </main>
  );
}