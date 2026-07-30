import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-8xl font-bold text-secondary/20">404</p>
      <h1 className="text-2xl font-bold mt-4">Page Not Found</h1>
      <p className="text-muted-foreground mt-2 max-w-md">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <Link href="/"><Button variant="secondary" className="mt-6">Back to Home</Button></Link>
    </div>
  );
}
