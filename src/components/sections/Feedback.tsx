
'use client';

import { useState } from 'react';
import { Star, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { sendFeedbackEmail } from '@/app/actions/send-feedback';

const Feedback = () => {
  const [rating, setRating] = useState<number>(0);
  const [hover, setHover] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      toast({
        title: "Please select a rating",
        description: "Your feedback helps me improve!",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await sendFeedbackEmail(rating, comment);

      if (result.success) {
        toast({
          title: "Feedback Sent!",
          description: "Thank you! Your feedback has been sent to ricavjason3@gmail.com",
        });
        setRating(0);
        setComment('');
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      toast({
        title: "Submission Error",
        description: "We couldn't send your email right now, but your rating was noted!",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="feedback" className="py-24 px-6 border-t border-border/5 bg-secondary/5">
      <div className="max-w-3xl mx-auto text-center space-y-12">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-5xl font-headline font-bold">Rate Your Experience</h2>
          <p className="text-muted-foreground text-lg">
            Before you leave, I&apos;d love to hear your thoughts on my portfolio.
          </p>
        </div>

        <Card className="glass-morphism border-white/10 overflow-hidden rounded-3xl">
          <CardHeader className="pt-10">
            <CardTitle className="text-2xl">Overall Rating</CardTitle>
            <CardDescription>How would you rate this portfolio?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 pb-10">
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  disabled={isSubmitting}
                  className="transition-transform hover:scale-110 focus:outline-none disabled:opacity-50"
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRating(star)}
                >
                  <Star
                    className={`h-10 w-10 ${
                      (hover || rating) >= star
                        ? 'fill-accent text-accent'
                        : 'text-muted-foreground/30'
                    } transition-colors duration-200`}
                  />
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 text-left max-w-lg mx-auto">
              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                  Your Feedback
                </label>
                <Textarea
                  placeholder="How can I improve this portfolio? Any suggestions or thoughts..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  disabled={isSubmitting}
                  className="min-h-[120px] bg-white/5 border-white/10 rounded-xl focus:ring-accent disabled:opacity-50"
                />
              </div>
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-12 rounded-xl transition-all"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Submit Feedback'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Feedback;
