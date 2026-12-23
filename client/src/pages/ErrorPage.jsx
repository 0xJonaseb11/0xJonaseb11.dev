import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

export default function ErrorPage() {
  return (
    <section className="py-24">
      <h1>Page not found</h1>
      <Link className="text-link mt-8" to="/"><FiArrowLeft /> Back home</Link>
    </section>
  );
}
