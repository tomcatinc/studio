import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { projects } from '@/lib/data';

export function ProjectsTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Project Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="hidden md:table-cell">Progress</TableHead>
          <TableHead className="hidden md:table-cell">Team Lead</TableHead>
          <TableHead className="text-right">Due Date</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projects.map((project) => (
          <TableRow key={project.id}>
            <TableCell>
              <div className="font-medium">{project.name}</div>
              <div className="hidden text-sm text-muted-foreground md:inline">
                {project.client}
              </div>
            </TableCell>
            <TableCell>
              <Badge
                variant={
                  project.status === 'Completed'
                    ? 'secondary'
                    : project.status === 'On Hold'
                    ? 'outline'
                    : 'default'
                }
                className={
                  project.status === 'In Progress'
                    ? 'bg-accent text-accent-foreground'
                    : ''
                }
              >
                {project.status}
              </Badge>
            </TableCell>
            <TableCell className="hidden md:table-cell">
              <div className="flex items-center gap-2">
                <Progress value={project.progress} className="h-2 w-24" />
                <span className="text-xs text-muted-foreground">
                  {project.progress}%
                </span>
              </div>
            </TableCell>
            <TableCell className="hidden md:table-cell">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={project.lead.avatarUrl}
                    alt={project.lead.name}
                  />
                  <AvatarFallback>{project.lead.initials}</AvatarFallback>
                </Avatar>
                <span>{project.lead.name}</span>
              </div>
            </TableCell>
            <TableCell className="text-right">{project.dueDate}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
