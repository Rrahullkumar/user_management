
"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./NavBar.module.css";

export default function NavBar() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  // Fetch the current user info on mount
  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch("/api/me", { credentials: "include" });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        setUser(null);
      }
    }
    fetchUser();
  }, []);

  // Handle logout
  async function handleLogout() {
    await fetch("/api/logout", { method: "POST" });
    setUser(null);
    router.push("/login");
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.navLeft}>
        <Link href="/" className={styles.logo}>UserManagemt</Link>
        <Link href="/users" className={styles.navLink}>Users</Link>
      </div>
      <div className={styles.navRight}>
        {user ? (
          <>
            <span className={styles.welcome}>Welcome, {user.name}</span>
            <Link href="/profile" className={styles.navLink}>Profile</Link>
            <button className={styles.logoutButton} onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className={styles.navLink}>Login</Link>
            <Link href="/register" className={styles.navLink}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
