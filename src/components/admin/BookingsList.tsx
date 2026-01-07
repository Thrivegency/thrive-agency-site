import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Mail, Building2, Calendar, MessageSquare, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Booking {
  id: string;
  name: string;
  email: string;
  company: string;
  message: string;
  status: string;
  created_at: string;
}

export default function BookingsList() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching bookings:', error);
    } else {
      setBookings(data || []);
    }
    setLoading(false);
  };

  const deleteBooking = async (id: string) => {
    if (!confirm('Är du säker på att du vill radera denna bokning?')) return;

    const { error } = await supabase
      .from('bookings')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting booking:', error);
      alert('Kunde inte radera bokningen');
    } else {
      setBookings(bookings.filter(b => b.id !== id));
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from('bookings')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error updating status:', error);
      alert('Kunde inte uppdatera status');
    } else {
      setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-700';
      case 'contacted':
        return 'bg-yellow-100 text-yellow-700';
      case 'completed':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'new':
        return 'Ny';
      case 'contacted':
        return 'Kontaktad';
      case 'completed':
        return 'Avslutad';
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Laddar bokningar...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Bokningar</h1>
          <Button onClick={fetchBookings} variant="outline">
            Uppdatera
          </Button>
        </div>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <MessageSquare size={48} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Inga bokningar än</h2>
            <p className="text-gray-600">Bokningar från kontaktformuläret visas här.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{booking.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                        {getStatusText(booking.status)}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Mail size={16} />
                        <a href={`mailto:${booking.email}`} className="hover:text-gray-900 hover:underline">
                          {booking.email}
                        </a>
                      </div>

                      {booking.company && (
                        <div className="flex items-center gap-2">
                          <Building2 size={16} />
                          <span>{booking.company}</span>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{new Date(booking.created_at).toLocaleString('sv-SE')}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteBooking(booking.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Radera bokning"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-1">Meddelande:</p>
                  <p className="text-gray-600 whitespace-pre-wrap">{booking.message}</p>
                </div>

                <div className="flex gap-2 pt-4 border-t border-gray-100">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(booking.id, 'new')}
                    disabled={booking.status === 'new'}
                  >
                    Ny
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(booking.id, 'contacted')}
                    disabled={booking.status === 'contacted'}
                  >
                    Kontaktad
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(booking.id, 'completed')}
                    disabled={booking.status === 'completed'}
                  >
                    Avslutad
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
