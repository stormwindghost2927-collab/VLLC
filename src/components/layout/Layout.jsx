import { Header } from "./Header.jsx";
import { Footer } from "./Footer.jsx";
import { useSmoothScroll } from "@/hooks/useSmoothScroll.jsx";
import styles from "./Layout.module.css";

export function Layout({ children }) {
  useSmoothScroll();

  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}
