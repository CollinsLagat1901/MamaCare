'use client';

import { useEffect, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { sendMessage } from './actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot, Loader2, Send, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type Message = {
  sender: 'user' | 'bot';
  text: string;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" disabled={pending}>
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Send className="h-4 w-4" />
      )}
      <span className="sr-only">Send message</span>
    </Button>
  );
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: 'Hello! I am MamaBot, your friendly health assistant. How can I help you today?',
    },
  ]);
  const [language, setLanguage] = useState<'en' | 'sw'>('en');

  const [state, formAction] = useFormState(sendMessage, undefined);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state?.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
    if (state?.response) {
      setMessages(prev => [...prev, { sender: 'bot', text: state.response! }]);
    }
  }, [state, toast]);

  useEffect(() => {
    // Auto-scroll to the bottom when a new message appears
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleFormSubmit = async (formData: FormData) => {
    const userMessage = formData.get('message') as string;
    if (!userMessage.trim()) return;

    // Add user message to state immediately
    setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);

    // Prepare history for the action
    const history = messages.map((msg, index) => {
      if(msg.sender === 'user') {
        const botMessage = messages[index + 1];
        return { user: msg.text, bot: botMessage?.text || '' };
      }
      return null;
    }).filter(Boolean);


    formData.set('language', language);
    formData.set('history', JSON.stringify(history));

    formAction(formData);
    formRef.current?.reset();
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
           <Avatar>
            <AvatarFallback className="bg-primary text-primary-foreground"><Bot /></AvatarFallback>
          </Avatar>
          <h1 className="text-xl font-bold font-headline">MamaBot</h1>
        </div>
        <Select value={language} onValueChange={(value: 'en' | 'sw') => setLanguage(value)}>
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="sw">Swahili</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                'flex items-start gap-4',
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.sender === 'bot' && (
                <Avatar>
                   <AvatarFallback className="bg-primary text-primary-foreground"><Bot /></AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-md rounded-lg px-4 py-3',
                  message.sender === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                <p className="text-sm whitespace-pre-wrap">{message.text}</p>
              </div>
               {message.sender === 'user' && (
                <Avatar>
                  <AvatarFallback><User /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form
          ref={formRef}
          action={handleFormSubmit}
          className="flex items-center gap-2"
        >
          <Input
            name="message"
            placeholder="Ask a question about your pregnancy..."
            autoComplete="off"
            required
          />
          <SubmitButton />
        </form>
         <p className="text-xs text-center text-muted-foreground mt-2">
            MamaBot is an AI assistant and not a substitute for a medical professional.
          </p>
      </div>
    </div>
  );
}
