import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { teamMembers } from '@/lib/data';
import { Send } from 'lucide-react';

const messages = [
  {
    id: 1,
    authorId: 1,
    text: "Hey team, what's the status on PROJ-001 materials delivery?",
    timestamp: '10:30 AM',
  },
  {
    id: 2,
    authorId: 2,
    text: 'Hi Alex. The steel beams are scheduled to arrive tomorrow morning at 9 AM.',
    timestamp: '10:32 AM',
  },
  {
    id: 3,
    authorId: 1,
    text: 'Great, thanks for the update, Maria!',
    timestamp: '10:33 AM',
  },
  {
    id: 4,
    authorId: 3,
    text: "I've updated the project timeline to reflect that. The foundation crew is ready to start as soon as they're on site.",
    timestamp: '10:35 AM',
  },
];

const memberMap = teamMembers.reduce((acc, member) => {
  acc[member.id] = member;
  return acc;
}, {} as any);

export function TeamChat() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Communication</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="h-80 space-y-4 overflow-y-auto rounded-md border bg-muted/50 p-4">
          {messages.map((message) => {
            const author = memberMap[message.authorId];
            return (
              <div key={message.id} className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={author.avatarUrl} />
                  <AvatarFallback>{author.initials}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <p className="font-semibold">{author.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {message.timestamp}
                    </p>
                  </div>
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-center space-x-2">
          <Input type="text" placeholder="Type a message..." />
          <Button type="submit" size="icon">
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
