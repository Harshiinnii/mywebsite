import "./page.css";

export default async function CategoryPage({ params }) {

  const { slug } = await params;

  if (!slug) return <div>No category found</div>;

  return (
    <div className="category-page">
      <h1>{slug.replaceAll("-", " ")}</h1>
    </div>
  );
}
