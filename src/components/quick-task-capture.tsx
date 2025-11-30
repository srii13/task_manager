'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Send, Loader2 } from 'lucide-react';
import { useFormStatus } from 'react-dom';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useTasks } from '@/context/task-context';
import { createTaskFromNlp } from '@/app/actions';

const formSchema = z.object({
  prompt: z.string().min(3, 'Please enter a task description.'),
});

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                </>
            ) : (
                <>
                    <Send className="mr-2 h-4 w-4" />
                    Create Task
                </>
            )}
        </Button>
    )
}

export function QuickTaskCapture() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const { addTask } = useTasks();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: '',
    },
  });

  const handleFormSubmit = async (values: z.infer<typeof formSchema>) => {
    const result = await createTaskFromNlp(values.prompt);
    
    if (result.success && result.task) {
      addTask(result.task);
      toast({
        title: 'Task Created!',
        description: `"${result.task.name}" has been added to your list.`,
      });
      form.reset();
      setOpen(false);
    } else {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: result.error || 'There was a problem creating your task.',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="icon"
          className="fixed bottom-8 right-8 h-14 w-14 rounded-full shadow-lg"
          aria-label="Create new task"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Quick Task Capture</DialogTitle>
          <DialogDescription>
            Describe your task using natural language. For example, "Call John
            tomorrow at 2 PM about the website redesign."
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form action={() => form.handleSubmit(handleFormSubmit)()} className="space-y-4">
            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Finalize UI component library due in 2 days for the website project, high priority"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <SubmitButton />
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
