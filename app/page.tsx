import WidgetBlog from "./components/section/WidgetBlog";
import BuildChart from "./components/section/BuildChart";

export default function Home() {
  return (
    <div className="flex flex-col gap-16">
      <WidgetBlog />
      <BuildChart />
    </div>
  );
}
