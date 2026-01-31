import React from 'react';
import { useEntries } from '../hooks/useEntries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Trash2, Calendar, Clock } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function EntryList() {
  const { entries, deleteEntry } = useEntries();

  if (entries.length === 0) {
    return (
      <div className="col-span-full text-center p-12 border-2 border-dashed rounded-lg bg-muted/50">
        <Calendar className="mx-auto h-12 w-12 text-muted-foreground opacity-50 mb-4" />
        <h3 className="text-lg font-medium">No entries yet</h3>
        <p className="text-muted-foreground mt-1">Start by adding your first daily log.</p>
      </div>
    );
  }

  return (
    <>
      {entries.map((entry) => (
        <Card key={entry.id} className="flex flex-col overflow-hidden transition-all hover:shadow-md">
          {entry.photo && (
            <div className="w-full h-48 bg-muted relative group overflow-hidden">
               <img 
                 src={entry.photo} 
                 alt="Activity" 
                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
               />
            </div>
          )}
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
               <div>
                 <CardTitle className="text-lg">
                    {format(parseISO(entry.date), 'MMMM d, yyyy')}
                 </CardTitle>
                 <CardDescription className="flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" />
                    {entry.timeIn} - {entry.timeOut}
                 </CardDescription>
               </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 text-sm text-muted-foreground whitespace-pre-wrap">
            {entry.activity}
          </CardContent>
          <CardFooter className="pt-2">
            <Button 
                variant="ghost" 
                size="sm" 
                className="ml-auto text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={() => {
                    if (confirm('Are you sure you want to delete this entry?')) {
                        deleteEntry(entry.id);
                    }
                }}
            >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
            </Button>
          </CardFooter>
        </Card>
      ))}
    </>
  );
}
