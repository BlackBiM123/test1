import { LiveDropProvider } from '@/context/LiveDropContext';
import { Header } from '@/components/Header/Header';
import { LiveDropStrip } from '@/components/LiveDropStrip/LiveDropStrip';

export default function Home() {
  return (
    <LiveDropProvider>
      <Header />
      <LiveDropStrip />
    </LiveDropProvider>
  );
}
