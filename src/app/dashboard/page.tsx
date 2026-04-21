'use client';

import {
  useUser,
  useFirestore,
  useCollection,
  useMemoFirebase,
} from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Logo } from '@/components/logo';
import AuthButton from '@/components/auth-button';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { HealthReport } from '@/lib/types';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const reportsQuery = useMemoFirebase(
    () =>
      user && firestore
        ? query(
            collection(firestore, 'users', user.uid, 'healthReports'),
            orderBy('createdAt', 'desc')
          )
        : null,
    [user, firestore]
  );

  const { data: reports, isLoading: areReportsLoading } =
    useCollection<HealthReport>(reportsQuery);

  const isLoading = isUserLoading || areReportsLoading;

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <ArrowLeft />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <Logo />
        </div>
        <AuthButton />
      </header>
      <main className="flex-1 flex flex-col items-center justify-start p-4 sm:p-6 md:p-8 overflow-auto">
        <div className="w-full max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>Health Dashboard</CardTitle>
              <CardDescription>
                A list of all your submitted health reports.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="flex justify-center items-center h-40">
                  <LoadingSpinner className="h-8 w-8" />
                </div>
              )}
              {!isLoading && !user && (
                <div className="text-center text-muted-foreground py-8">
                  <p>Please log in to view your dashboard.</p>
                  <Button asChild className="mt-4">
                    <Link href="/">Go to Homepage</Link>
                  </Button>
                </div>
              )}
              {!isLoading && user && reports?.length === 0 && (
                <div className="text-center text-muted-foreground py-8">
                  <p>You have not submitted any health reports yet.</p>
                  <Button asChild className="mt-4">
                    <Link href="/application">Submit a Report</Link>
                  </Button>
                </div>
              )}
              {!isLoading && user && reports && reports.length > 0 && (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Age</TableHead>
                      <TableHead>Gender</TableHead>
                      <TableHead>Symptoms</TableHead>
                      <TableHead>Submitted</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell className="font-medium">
                          {report.name}
                        </TableCell>
                        <TableCell>{report.age}</TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className="capitalize"
                          >
                            {report.gender}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {report.disease}
                        </TableCell>
                        <TableCell>
                          {report.createdAt
                            ? format(
                                report.createdAt.toDate(),
                                'MMM d, yyyy'
                              )
                            : 'N/A'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
