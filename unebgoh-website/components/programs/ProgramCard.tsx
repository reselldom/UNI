import { Card, CardContent } from "@/components/ui/card";
import { Clock, BookOpen } from "lucide-react";

interface ProgramCardProps {
  title: string;
  duration: string;
  degree: string;
  description?: string;
  items?: string[];
}

const ProgramCard = ({ title, duration, degree, description, items }: ProgramCardProps) => {
  return (
    <Card className="h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold font-heading text-foreground mb-2">
              {title}
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                <BookOpen className="h-3 w-3" />
                {degree}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent/10 text-accent-foreground rounded-full text-sm font-medium">
                <Clock className="h-3 w-3" />
                {duration}
              </span>
            </div>
          </div>
        </div>
        
        {description && (
          <p className="text-muted-foreground mb-4">
            {description}
          </p>
        )}
        
        {items && items.length > 0 && (
          <ul className="space-y-2">
            {items.map((item, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};

export default ProgramCard;
