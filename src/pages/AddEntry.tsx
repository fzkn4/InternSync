import React from 'react';
import EntryForm from '../components/EntryForm';

export default function AddEntry() {
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">New Entry</h1>
        <p className="text-muted-foreground">Document your internship activity.</p>
      </div>
      <EntryForm />
    </div>
  );
}
