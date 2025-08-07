export default function GreetingCard({ name }) {

  
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "20px",
        margin: "10px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        backgroundColor: "#f9f9f9",
        textAlign: "center",
      }}
    >
      <h3>Hello, {name}! Welcome to React.</h3>
      
    </div>
  );
}
