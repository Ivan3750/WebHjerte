import BlogDiscountBanner from "../../components/ui/BlogDiscountBanner";

export default function BlogLayout({ children }) {
  return (
    <>
      {children}
      <BlogDiscountBanner />
    </>
  );
}
