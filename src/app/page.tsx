import "@fontsource/pixelify-sans/latin-700.css";
import "@fontsource-variable/nunito";
import "./town.css";
import { Town } from "@/components/town/Town";

export default function Home() {
  return <Town mailEnabled={!!process.env.RESEND_API_KEY} />;
}
