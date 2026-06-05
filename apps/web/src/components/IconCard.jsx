
import React from 'react';

const IconCard = ({ icon: Icon, title, description, className = '' }) => {
  return (
    <div className={`flex flex-col items-start gap-4 ${className}`}>
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10">
        <Icon className="h-7 w-7 text-primary" />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2 leading-snug">{title}</h3>
        <p className="text-muted-foreground leading-relaxed text-sm">{description}</p>
      </div>
    </div>
  );
};

export default IconCard;
