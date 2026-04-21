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
import { Logo } from '@/components/logo';
import AuthButton from '@/components/auth-button';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { HealthReport } from '@/lib/types';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';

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
                A list of all your submitted health reports and their AI
                analysis.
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
                <Accordion type="single" collapsible className="w-full">
                  {reports.map((report) => (
                    <AccordionItem value={report.id} key={report.id}>
                      <AccordionTrigger className="hover:no-underline">
                        <div className="flex justify-between items-center w-full pr-4">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 text-left">
                            <span className="font-semibold">{report.name}</span>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span>Age: {report.age}</span>
                              <Badge
                                variant="secondary"
                                className="capitalize"
                              >
                                {report.gender}
                              </Badge>
                            </div>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {report.createdAt
                              ? format(
                                  report.createdAt.toDate(),
                                  'MMM d, yyyy'
                                )
                              : 'N/A'}
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="p-4 bg-muted/50 rounded-md">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2">
                              Symptoms Reported
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {report.disease}
                            </p>
                          </div>
                          <Separator />
                          <div>
                            <h4 className="font-semibold mb-2">
                              AI Preliminary Analysis
                            </h4>
                            {report.analysis ? (
                              <p className="text-sm text-foreground whitespace-pre-wrap">
                                {report.analysis}
                              </p>
                            ) : (
                              <p className="text-sm text-muted-foreground">
                                No analysis available for this report.
                              </p>
                            )}
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
