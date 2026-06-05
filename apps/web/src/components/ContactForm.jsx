
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm();

  const enquiryTypes = [
    'MLFF Tolling Software',
    'ATMS Software',
    'Tender/RFP Discussion',
    'Partnership',
    'Company Profile Request',
    'Careers',
    'General Enquiry'
  ];

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    // Simulate form submission delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Store in localStorage
    const formData = {
      ...data,
      timestamp: new Date().toISOString()
    };
    
    const existingData = JSON.parse(localStorage.getItem('contactFormSubmissions') || '[]');
    existingData.push(formData);
    localStorage.setItem('contactFormSubmissions', JSON.stringify(existingData));
    
    setIsSubmitting(false);
    toast.success('Thank you for your enquiry. We will contact you shortly.');
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="name" className="text-secondary font-medium">Name *</Label>
          <Input
            id="name"
            type="text"
            placeholder="Your full name"
            className="text-foreground placeholder:text-muted-foreground focus-visible:ring-[hsl(var(--primary))] focus-visible:border-[hsl(var(--primary))] border-border"
            {...register('name', { required: 'Name is required' })}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        {/* Company/Organization */}
        <div className="space-y-2">
          <Label htmlFor="company" className="text-secondary font-medium">Company/Organization *</Label>
          <Input
            id="company"
            type="text"
            placeholder="Your organization"
            className="text-foreground placeholder:text-muted-foreground focus-visible:ring-[hsl(var(--primary))] focus-visible:border-[hsl(var(--primary))] border-border"
            {...register('company', { required: 'Company/Organization is required' })}
          />
          {errors.company && (
            <p className="text-sm text-destructive">{errors.company.message}</p>
          )}
        </div>

        {/* Designation */}
        <div className="space-y-2">
          <Label htmlFor="designation" className="text-secondary font-medium">Designation *</Label>
          <Input
            id="designation"
            type="text"
            placeholder="Your role"
            className="text-foreground placeholder:text-muted-foreground focus-visible:ring-[hsl(var(--primary))] focus-visible:border-[hsl(var(--primary))] border-border"
            {...register('designation', { required: 'Designation is required' })}
          />
          {errors.designation && (
            <p className="text-sm text-destructive">{errors.designation.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-secondary font-medium">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="your.email@example.com"
            className="text-foreground placeholder:text-muted-foreground focus-visible:ring-[hsl(var(--primary))] focus-visible:border-[hsl(var(--primary))] border-border"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address'
              }
            })}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-secondary font-medium">Phone *</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+91-XXXXXXXXXX"
            className="text-foreground placeholder:text-muted-foreground focus-visible:ring-[hsl(var(--primary))] focus-visible:border-[hsl(var(--primary))] border-border"
            {...register('phone', { required: 'Phone is required' })}
          />
          {errors.phone && (
            <p className="text-sm text-destructive">{errors.phone.message}</p>
          )}
        </div>

        {/* Enquiry Type */}
        <div className="space-y-2">
          <Label htmlFor="enquiryType" className="text-secondary font-medium">Enquiry Type *</Label>
          <Select onValueChange={(value) => setValue('enquiryType', value)}>
            <SelectTrigger id="enquiryType" className="text-foreground focus-visible:ring-[hsl(var(--primary))] focus-visible:border-[hsl(var(--primary))] border-border">
              <SelectValue placeholder="Select enquiry type" />
            </SelectTrigger>
            <SelectContent>
              {enquiryTypes.map((type) => (
                <SelectItem key={type} value={type} className="focus:bg-[hsl(var(--primary))/0.1] focus:text-[hsl(var(--primary))]">
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <input
            type="hidden"
            {...register('enquiryType', { required: 'Enquiry type is required' })}
          />
          {errors.enquiryType && (
            <p className="text-sm text-destructive">{errors.enquiryType.message}</p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Label htmlFor="message" className="text-secondary font-medium">Message *</Label>
        <Textarea
          id="message"
          placeholder="Please provide details about your enquiry"
          rows={6}
          className="text-foreground placeholder:text-muted-foreground resize-none focus-visible:ring-[hsl(var(--primary))] focus-visible:border-[hsl(var(--primary))] border-border"
          {...register('message', { required: 'Message is required' })}
        />
        {errors.message && (
          <p className="text-sm text-destructive">{errors.message.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full md:w-auto bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--primary-hover))] active:bg-[hsl(var(--primary-light))] transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
      </Button>
    </form>
  );
};

export default ContactForm;
