import { useCallback, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Loader } from "./components/Loader";
import { MenuSection } from "./components/MenuSection";
import { OrderSection } from "./components/OrderSection";
import { StorySection } from "./components/StorySection";

export function App() {
  const [videoReady, setVideoReady] = useState(false);

  const handleVideoReady = useCallback(() => {
    setVideoReady(true);
  }, []);

  return (
    <>
      <Loader videoReady={videoReady} />
      <Header />
      <main>
        <Hero onVideoReady={handleVideoReady} />
        <StorySection />
        <MenuSection />
        <OrderSection />
      </main>
    </>
  );
}

export default App;
