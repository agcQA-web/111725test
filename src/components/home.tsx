import PropertyGrid from "./PropertyGrid";
import { mockProperties } from "@/data/mockProperties";

function Home() {
  return (
    <div className="min-h-screen w-full bg-white">
      <PropertyGrid properties={mockProperties} />
    </div>
  );
}

export default Home;