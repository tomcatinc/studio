'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { handleResourceAllocation } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Lightbulb, TriangleAlert } from 'lucide-react';
import React from 'react';

const initialState = {
  message: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Allocating...' : 'Allocate Resources'}
    </Button>
  );
}

export function ResourceAllocator() {
  const [state, formAction] = useFormState(handleResourceAllocation, initialState);

  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle>AI Resource Allocator</CardTitle>
          <CardDescription>
            Input project requirements and available resources to generate an
            optimal allocation plan.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-2">
            <Label htmlFor="projects">
              Projects (one per line: ID;Requirements;Deadline;Priority)
            </Label>
            <Textarea
              id="projects"
              name="projects"
              placeholder="PROJ-001;2 excavators, 5 workers;2024-12-31;High&#10;PROJ-002;1 crane, 3 steel workers;2024-11-30;Medium"
              rows={4}
              required
            />
            {state?.errors?.projects && (
              <p className="text-sm text-destructive">{state.errors.projects[0]}</p>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="availableResources">Available Resources</Label>
            <Textarea
              id="availableResources"
              name="availableResources"
              placeholder="3 excavators, 10 workers, 1 crane, 5 steel workers, 200 tons of steel"
              rows={3}
              required
            />
            {state?.errors?.availableResources && (
              <p className="text-sm text-destructive">{state.errors.availableResources[0]}</p>
            )}
          </div>
          {state?.message && !state.allocationPlan && (
            <Alert variant={state.errors ? "destructive" : "default"}>
              {state.errors ? <TriangleAlert className="h-4 w-4" /> : <Lightbulb className="h-4 w-4" />}
              <AlertTitle>{state.errors ? 'Error' : 'Status'}</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
      {state?.allocationPlan && (
        <div className="p-6 pt-0">
          <h3 className="mb-4 text-lg font-semibold">Allocation Plan</h3>
           <Alert className="mb-4">
              <Lightbulb className="h-4 w-4" />
              <AlertTitle>Success!</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project ID</TableHead>
                  <TableHead>Allocated Resources</TableHead>
                  <TableHead>Justification</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.allocationPlan.map((plan, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {plan.projectId}
                    </TableCell>
                    <TableCell>{plan.allocatedResources}</TableCell>
                    <TableCell>{plan.justification}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      )}
    </Card>
  );
}
