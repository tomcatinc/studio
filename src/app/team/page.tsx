
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { teamMembers } from "@/lib/data";


export default function TeamPage() {
  return (
    <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Meet Our Team</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          The expert professionals dedicated to bringing your vision to life.
        </p>
      </div>
      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
       {teamMembers.map((member) => (
          <Card key={member.id} className="text-center">
            <CardHeader>
              <Avatar className="h-32 w-32 mx-auto">
                <AvatarImage src={member.avatarUrl} alt={member.name} />
                <AvatarFallback>{member.initials}</AvatarFallback>
              </Avatar>
            </CardHeader>
            <CardContent>
              <CardTitle>{member.name}</CardTitle>
              <p className="text-muted-foreground">{member.role}</p>
            </CardContent>
          </Card>
        ))}
      </main>
    </div>
  );
}
