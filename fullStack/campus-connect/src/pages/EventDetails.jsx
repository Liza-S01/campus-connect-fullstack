// import { useState, useEffect } from 'react';
// import { useParams, Link, useNavigate } from 'react-router-dom';
// import { getEvent, deleteEvent } from '../api';

// export default function EventDetails() {
//     const { id } = useParams();
//     const navigate = useNavigate();

//     const [event, setEvent] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');

//     useEffect(() => {
//         setLoading(true);
//         setError('');

//         getEvent(id)
//             .then((data) => setEvent(data))
//             .catch((err) => setError(err.message))
//             .finally(() => setLoading(false));
//     }, [id]);

//     async function handleDelete() {
//         try {
//             await deleteEvent(id);
//             navigate('/');
//         } catch (err) {
//             setError(err.message);
//         }
//     }

//     if (loading) {
//         return (
//             <main className="container">
//                 <p>Loading...</p>
//             </main>
//         );
//     }

//     if (error) {
//         return (
//             <main className="container">
//                 <p role="alert" className="error">
//                     {error}
//                 </p>
//             </main>
//         );
//     }

//     return (
//         <main className="container">
//             <Link to="/">← Back to events</Link>

//             <article className="card details">
//                 <span className="badge">{event.category}</span>

//                 <h1>{event.title}</h1>

//                 <p className="muted">
//                     Organised by {event.club}
//                 </p>

//                 <p>Date: {event.date}</p>

//                 <p>
//                     Seats: {event.registered} of {event.seats} taken
//                 </p>

//                 <button onClick={handleDelete}>
//                     Delete event
//                 </button>
//             </article>
//         </main>
//     );
// }


import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEvent } from '../api';

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getEvent(id)
      .then((data) => setEvent(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <main className="container"><p className="muted">Loading event details...</p></main>;
  if (error) return <main className="container"><p role="alert" className="error">{error}</p></main>;

  const seatsLeft = Math.max(0, event.seats - event.registered);
  const fillPercent = event.seats > 0 ? Math.min(100, Math.round((event.registered / event.seats) * 100)) : 0;
  const badgeClass = `badge badge-${(event.category || 'tech').toLowerCase()}`;

  return (
    <main className="container">
      <Link to="/" className="back-link">← Back to events</Link>
      <article className="card details">
        <div>
          <span className={badgeClass}>{event.category}</span>
        </div>
        <h1>{event.title}</h1>
        <p className="muted">Organised by {event.club}</p>

        <div className="details-meta">
          <div className="details-meta-item">
            <span>Date</span>
            <strong>{event.date}</strong>
          </div>
          <div className="details-meta-item">
            <span>Capacity</span>
            <strong>{event.registered} / {event.seats} taken</strong>
          </div>
          <div className="details-meta-item">
            <span>Availability</span>
            <strong>{seatsLeft > 0 ? `${seatsLeft} seats left` : 'Sold out'}</strong>
          </div>
        </div>

        <div className="capacity-bar">
          <div
            className={seatsLeft === 0 ? 'capacity-fill full' : 'capacity-fill'}
            style={{ width: `${fillPercent}%` }}
          />
        </div>
      </article>
    </main>
  );
}


