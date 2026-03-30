const inputStyle = {
  padding: "14px",
  borderRadius: "10px",
  border: "1px solid #333",
  background: "#111",
  color: "white"
};

const projects = [
  {
    title: "Cloud Storage System",
    desc: "Personal cloud storage hosted on my own server using Node.js",
    link: "https://file.xiaokelovedake.online/"
  },
  {
    title: "Neon Survival",
    desc: "This is my first time using github + vercel to host a simply survival game with buff system.",
    link: "https://neon-survival-game.vercel.app/"
  },
  {
    title: "Performance Optimization",
    desc: "Improved query performance and reduced system workload",
    link: "https://your-project-link.com"
  }
];

export default function App() {
  return (
    <div style={{
      background: "#0a0a0a",
      color: "white",
      minHeight: "100vh",
      fontFamily: "Inter, Arial",
      padding: "40px",
      scrollBehavior: "smooth"
    }}>
      
      {/* Navbar */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "80px"
      }}>
        <h2 style={{ fontWeight: "bold" }}>Vincent Lau Chen Zheng</h2>

        <div style={{ display: "flex", gap: "20px" }}>
          <a href="#about" style={navLink}>About</a>
          <a href="#projects" style={navLink}>Projects</a>
          <a href="#contact" style={navLink}>Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        maxWidth: "800px",
        margin: "0 auto",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "56px",
          fontWeight: "bold",
          lineHeight: "1.2"
        }}>
          Backend Developer  
          <br />
          Building Scalable Systems
        </h1>

        <p style={{
          color: "#aaa",
          marginTop: "20px",
          fontSize: "18px"
        }}>
          I specialize in Java development, SQL, API design, and performance optimization.  
          Passionate about creating efficient and scalable backend systems.
        </p>

        <div style={{
          marginTop: "40px",
          display: "flex",
          justifyContent: "center",
          gap: "20px"
        }}>
          <a href="#projects">
            <button style={primaryBtn}>View Projects</button>
          </a>

          <a href="#contact">
            <button style={secondaryBtn}>Contact Me</button>
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" style={sectionStyle}>
        <h2 style={sectionTitle}>About Me</h2>
        <p style={sectionText}>
          I am a backend developer with experience in Java, SQL, and web development with API. 
          I have a strong background in performance optimization and building scalable systems. 
          I am passionate about creating efficient and reliable backend solutions that power modern applications.
        </p>
      </section>

      {/* Projects */}
<section id="projects" style={sectionStyle}>
  <h2 style={sectionTitle}>Projects</h2>

  <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "40px"
  }}>
    
    {projects.map((p, i) => (
      <a 
        key={i}
        href={p.link}
        target="_blank"
        style={{ textDecoration: "none" }}
      >
        <div 
          style={{
            ...cardStyle,
            transition: "all 0.3s ease",
            cursor: "pointer"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-10px) scale(1.02)";
            e.currentTarget.style.boxShadow = "0 20px 40px rgba(255,255,255,0.1)";
            e.currentTarget.style.border = "1px solid #555";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0) scale(1)";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.border = "1px solid #222";
          }}
        >
          <h3>{p.title}</h3>
          <p style={{ color: "#aaa", marginTop: "10px" }}>
            {p.desc}
          </p>
        </div>
      </a>
    ))}

  </div>
</section>

      {/* Contact */}
      <section id="contact" style={sectionStyle}>
        <h2 style={sectionTitle}>Contact Me</h2>
        <p style={{ color: "#aaa" }}>
          Feel free to reach out for opportunities or collaborations
        </p>

        <form style={{
          marginTop: "40px",
          maxWidth: "500px",
          marginInline: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}>
          <input type="text" placeholder="Your Name" style={inputStyle} />
          <input type="email" placeholder="Your Email" style={inputStyle} />
          <textarea placeholder="Your Message" rows={5} style={inputStyle} />

          <a href="mailto:vincentlau833@gmail.com">
            <button type="button" style={primaryBtn}>
              Send Message
            </button>
          </a>
        </form>

        <p style={{ marginTop: "20px", color: "#777" }}>
          Or email me directly: vincentlau833@gmail.com
        </p>
      </section>

    </div>
  );
}

/* Styles */
const navLink = {
  color: "#aaa",
  textDecoration: "none"
};

const sectionStyle: React.CSSProperties = {
  marginTop: 120,
  maxWidth: 900,
  marginInline: "auto" as any,
  textAlign: "center"
};

const sectionTitle = {
  fontSize: "36px",
  fontWeight: "bold"
};

const sectionText = {
  color: "#aaa",
  marginTop: "20px"
};

const cardStyle = {
  background: "#111",
  padding: "20px",
  borderRadius: "12px",
  border: "1px solid #222"
};

const primaryBtn = {
  padding: "14px 28px",
  borderRadius: "12px",
  border: "none",
  background: "white",
  color: "black",
  cursor: "pointer",
  fontWeight: "bold"
};

const secondaryBtn = {
  padding: "14px 28px",
  borderRadius: "12px",
  border: "1px solid #555",
  background: "transparent",
  color: "white",
  cursor: "pointer"
};