
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const SectionCard = ({ icon: Icon, title, description, className = '' }) => {
  return (
    <Card className={`h-full transition-all duration-300 hover:shadow-lg ${className}`}>
      <CardContent className="p-6 flex flex-col h-full">
        {Icon && (
          <div className="mb-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10">
              <Icon className="h-6 w-6 text-accent" />
            </div>
          </div>
        )}
        <h3 className="text-xl font-semibold mb-3 leading-snug">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
};

export default SectionCard;
