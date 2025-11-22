import React from "react";

// Helper: get user status and reason
function getStatusAndReason(followers, following, likes) {
  if (typeof followers !== "number" || typeof following !== "number" || typeof likes !== "number")
    return {
      status: "Error: No Data",
      reason: "Unable to read followers/following/likes. Please check backend or database."
    };

  if (followers === 0 && following === 0 && likes === 0)
    return {
      status: "No Data Found",
      reason: "No activity found for this user. Please verify your data import, backend, and username."
    };

  if (followers < 20 && following > 100) {
    return {
      status: "Not Genuine",
      reason: "High following but very few followers. Likely a suspicious/bot account."
    };
  }
  if (likes > (followers + following)) {
    return {
      status: "Not Genuine",
      reason: "Likes much higher than follower/following count—possible inauthentic engagement."
    };
  }
  if (followers > 500 && likes > 500) {
    return {
      status: "Genuine",
      reason: "High popularity and good engagement. Looks legitimate."
    };
  }
  return {
    status: "Genuine",
    reason: "No clear signs of suspicious activity."
  };
}

export default function AnalysisPage({ result }) {
  if (!result)
    return (
      <SectionWrapper>
        <div style={{color: "#b91c1c", padding:36, fontWeight:600, fontSize:20}}>No result to display.</div>
      </SectionWrapper>
    );

  if (result.error)
    return (
      <SectionWrapper>
        <div style={{ color: "red", fontSize: 22, padding: 32, fontWeight: 800 }}>{result.error}</div>
      </SectionWrapper>
    );

  // Accept both numeric and string-encoded values:
  const followers = Number(result.followers) || 0;
  const following = Number(result.following) || 0;
  const likes = Number(result.likes) || 0;
  const username = result.username || "";

  const { status, reason } = getStatusAndReason(followers, following, likes);

  const data = [
    { label: "Followers", value: followers, color: "#2563eb" },
    { label: "Following", value: following, color: "#a21caf" },
    { label: "Likes", value: likes, color: "#f59e42" }
  ];

  // Pie chart
  const total = Math.max(followers + following + likes, 1);
  let startAngle = 0;
  const arcs = data.map((item) => {
    const angle = (item.value / total) * 360;
    const arc = { ...item, start: startAngle, end: startAngle + angle };
    startAngle += angle;
    return arc;
  });

  function describeArc(cx, cy, r, startAngle, endAngle) {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
    return [
      "M", cx, cy,
      "L", start.x, start.y,
      "A", r, r, 0, largeArcFlag, 0, end.x, end.y,
      "Z"
    ].join(" ");
  }

  function polarToCartesian(cx, cy, r, angle) {
    const rad = (angle - 90) * Math.PI / 180.0;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  return (
    <SectionWrapper>
      <div
        style={{
          padding: '2.7rem 2.2rem 2rem 2.2rem',
          borderRadius: '32px',
          background: 'rgba(255,255,255,0.93)',
          boxShadow: '0 4px 38px 10px #5164b044',
          maxWidth: '570px',
          margin: '5rem auto 2rem auto',
          textAlign: "center",
          fontFamily: 'Rubik, Arial, sans-serif',
          borderTop: `8px solid ${status === "Genuine" ? "#0ea672" : status === "Not Genuine" ? "#d97706" : "#b91c1c"}`
        }}
      >
        <h2 style={{
          color: "#0ea5e9",
          marginBottom: "18px",
          letterSpacing: 0.5,
          fontWeight: 800,
          fontSize: "2.2rem"
        }}>
          Account Analysis
        </h2>
        <div style={{
          fontWeight: 900,
          fontSize: "1.1rem",
          color: "#2b2367"
        }}>
          <span style={{
            background: "#f4f7fc",
            padding: "7px 22px",
            borderRadius: "19px",
            border: "2px solid #c6dbf6",
            marginBottom: "1rem",
            display: "inline-block",
          }}>
            @{username || <span style={{ color: "#888"}}>unknown user</span>}
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", margin: "1.5rem 0 2rem 0" }}>
          {data.map(item => (
            <div key={item.label} style={{
              padding: '14px 31px',
              background: "#f2f7fa",
              borderRadius: '23px',
              border: `1.5px solid ${item.color}40`,
              boxShadow: '0 1px 6px 0 #a0bcf033',
              textAlign: 'center',
              margin: "0 8px",
              fontWeight: 700,
              minWidth: 80
            }}>
              <div style={{ color: item.color, fontSize: 32, fontWeight: 900, textShadow: "0 0 5px #deeafd50" }}>
                {item.value}
              </div>
              <div style={{ color: "#444", fontWeight: 700 }}>{item.label}</div>
            </div>
          ))}
        </div>
        <svg width={230} height={230} viewBox="0 0 230 230" style={{ display: "block", margin: "2.5rem auto" }}>
          {arcs.map((arc) => (
            <path
              key={arc.label}
              d={describeArc(115, 115, 100, arc.start, arc.end)}
              fill={arc.color}
              opacity="0.75"
              stroke="#fafbfc"
              strokeWidth="2"
            />
          ))}
          <circle cx={115} cy={115} r={60} fill="#e8f6fa" opacity="0.97" />
          <text x="115" y="127" textAnchor="middle" fill={status === "Genuine" ? "#0ea672" : status === "Not Genuine" ? "#d97706" : "#b91c1c"}
            fontSize="1.3rem" fontWeight="bold" style={{letterSpacing:2}}>
            {status}
          </text>
        </svg>
        <div style={{ paddingTop: "6px" }}>
          <b style={{ color: "#33258f" }}>Reason:</b>
          <div style={{
            margin: "18px auto 0 auto",
            background: status === "Genuine" ? "#d1fae5" : status === "Not Genuine" ? "#fef3c7" : "#fee2e2",
            color: status === "Genuine" ? "#03694b" : status === "Not Genuine" ? "#923c04" : "#b91c1c",
            padding: "16px 22px",
            borderRadius: "13px",
            fontWeight: 600,
            maxWidth: "80%",
            fontSize: "1.11rem",
            boxShadow: "0 1px 6px 0 #d0e5ef"
          }}>
            {reason}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// Separate for animated background
function SectionWrapper({ children }) {
  return (
    <div style={{ position: "relative", minHeight: "100vh", width: "100vw" }}>
      <div style={{
        minHeight: "100vh",
        minWidth: "100vw",
        position: "fixed",
        left: 0,
        top: 0,
        zIndex: -100,
        background: `linear-gradient(120deg,rgba(32,54,143,0.40),rgba(93,131,205,0.18)),
          url('https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1600&q=80') center center / cover no-repeat`
      }} />
      {children}
    </div>
  );
}
