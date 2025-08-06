// checkSession.js
export const checkSession = async (requiredRole) => {
  try {
    const res = await fetch("http://localhost:5000/api/check-session", {
      method: "GET",
      credentials: "include", // Required to send session cookie
    });

    if (!res.ok) return false;

    const data = await res.json();
    return data.role === requiredRole; // ✅ Only allow if role matches
  } catch (err) {
    console.error("Session check failed:", err);
    return false;
  }
};
