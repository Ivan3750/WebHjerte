import BlogDiscountBanner from "../../components/ui/BlogDiscountBanner";
import BlogAnalytics from "../../components/ui/BlogAnalytics";

export default function BlogLayout({ children }) {
  return (
    <>
      {children}
      <BlogDiscountBanner />
      <BlogAnalytics />
    </>
  );
}
