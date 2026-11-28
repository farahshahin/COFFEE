import AboutIntro from "../components/AboutIntro";
import AboutValues from "../components/AboutValues";
import AboutClosing from "../components/AboutClosing";

export default function About() {
  return (
    <main style={{ backgroundColor: "#FBF5EB", color: "#493326" }}>
      <AboutIntro />
      <AboutValues />
      <AboutClosing />
    </main>
  );
}
