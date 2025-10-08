import CardSection from "./components/CardSection";
import HeroSection from "./components/HeroSection";
import Testimonials from "./components/Testimonials";

export default function Home() {
  return (
    <div 
        style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '3rem',
        }}
    >
        <HeroSection/>
        <CardSection/>
        <Testimonials/>
    </div>
  );
}
