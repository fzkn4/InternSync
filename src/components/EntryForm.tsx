import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEntries } from '../hooks/useEntries';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Loader2 } from 'lucide-react';

export default function EntryForm() {
  const navigate = useNavigate();
  const { addEntry } = useEntries();
  const [loading, setLoading] = useState(false);
  
  const today = new Date().toISOString().split('T')[0];
  
  const [date, setDate] = useState(today);
  const [timeIn, setTimeIn] = useState('09:00');
  const [timeOut, setTimeOut] = useState('17:00');
  const [activity, setActivity] = useState('');
  const [photo, setPhoto] = useState<string | undefined>(undefined);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File size too large (max 5MB)");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate a small delay for better UX feel
    setTimeout(() => {
        addEntry({
        date,
        timeIn,
        timeOut,
        activity,
        photo,
        });
        setLoading(false);
        navigate('/');
    }, 500);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Daily Log Details</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
             <Label htmlFor="date">Date</Label>
             <Input 
                id="date" 
                type="date" 
                required 
                value={date} 
                onChange={e => setDate(e.target.value)} 
             />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="timeIn">Time In</Label>
                <Input 
                    id="timeIn" 
                    type="time" 
                    required 
                    value={timeIn} 
                    onChange={e => setTimeIn(e.target.value)} 
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="timeOut">Time Out</Label>
                <Input 
                    id="timeOut" 
                    type="time" 
                    required 
                    value={timeOut} 
                    onChange={e => setTimeOut(e.target.value)} 
                />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="activity">Activity Description</Label>
            <Textarea 
                id="activity" 
                placeholder="What did you do today?" 
                className="min-h-[100px]"
                required
                value={activity}
                onChange={e => setActivity(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="photo">Photo Documentation (Optional)</Label>
            <Input 
                id="photo" 
                type="file" 
                accept="image/*"
                onChange={handleFileChange}
            />
            {photo && (
                <div className="mt-2 w-full h-48 rounded-md overflow-hidden border">
                    <img src={photo} alt="Preview" className="w-full h-full object-cover" />
                </div>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => navigate('/')}>Cancel</Button>
            <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Entry
            </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
