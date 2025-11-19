import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle } from 'lucide-react';
import { OverviewCards } from '@/components/dashboard/overview-cards';
import { ProjectsTable } from '@/components/dashboard/projects-table';
import { ResourceAllocator } from '@/components/dashboard/resource-allocator';
import { TeamChat } from '@/components/dashboard/team-chat';
import { Header } from '@/components/header';

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <Header
        title="Dashboard"
        action={
          <Button size="sm">
            <PlusCircle />
            Add Project
          </Button>
        }
      />
      <main className="flex flex-1 flex-col gap-4">
        <OverviewCards />
        <Tabs defaultValue="projects">
          <TabsList className="grid w-full grid-cols-1 sm:w-auto sm:grid-cols-3">
            <TabsTrigger value="projects">Projects Overview</TabsTrigger>
            <TabsTrigger value="resources">Resource Allocation</TabsTrigger>
            <TabsTrigger value="team">Team Chat</TabsTrigger>
          </TabsList>
          <TabsContent value="projects">
            <Card>
              <CardHeader>
                <CardTitle>Current Projects</CardTitle>
                <CardDescription>
                  An overview of all ongoing and upcoming projects.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ProjectsTable />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="resources">
            <ResourceAllocator />
          </TabsContent>
          <TabsContent value="team">
            <TeamChat />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
