import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function HouseMapsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">House Maps & Floor Plans</h1>
        <p className="text-muted-foreground">Browse pre-designed house maps or request custom architectural plans</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Card key={item} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center">
                <span className="text-muted-foreground">Floor Plan {item}</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Modern House Plan {item}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {item} Marla - {item + 2} Bedrooms - {item + 1} Bathrooms
              </p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg">PKR {(item * 50000).toLocaleString()}</span>
                <Button variant="primary" size="sm">View Details</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}