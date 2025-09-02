import Image from "next/image";
import { html, css } from 'react-strict-dom'

export default function Home() {
  return (
    <html.div style={styles.main}>
      hello
      </html.div>
  );
}

const styles = css.create({
  main: {
    color: 'red'
  }
})